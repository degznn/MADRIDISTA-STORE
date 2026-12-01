import { useEffect, useState } from "react";

import ErrorMessage from "../components/ErrorMessage";
import Loader from "../components/Loader";
import api from "../services/api";

const blankProduct = { name: "", description: "", price: "", stock: "", available_sizes: "", category: "" };

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [productForm, setProductForm] = useState(blankProduct);
  const [categoryName, setCategoryName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadData = async () => {
    setLoading(true); setError("");
    try { const [productResult, categoryResult] = await Promise.all([api.get("products/"), api.get("categories/")]); setProducts(productResult.data); setCategories(categoryResult.data); }
    catch { setError("No fue posible cargar los datos de administración."); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadData(); }, []);
  const productChange = (event) => setProductForm({ ...productForm, [event.target.name]: event.target.value });
  const submitProduct = async (event) => {
    event.preventDefault(); setError(""); setMessage("");
    const payload = { ...productForm, price: Number(productForm.price), stock: Number(productForm.stock), available_sizes: productForm.available_sizes.split(",").map((size) => size.trim().toUpperCase()).filter(Boolean), category: Number(productForm.category) };
    try { if (editingId) await api.put(`products/${editingId}/`, payload); else await api.post("products/", payload); setProductForm(blankProduct); setEditingId(null); setMessage("Producto guardado correctamente."); loadData(); }
    catch (requestError) { setError(Object.values(requestError.response?.data ?? {}).flat().join(" ") || "No fue posible guardar el producto."); }
  };
  const editProduct = (product) => { setEditingId(product.id); setProductForm({ name: product.name, description: product.description, price: product.price, stock: product.stock, available_sizes: (product.available_sizes ?? []).join(", "), category: String(product.category) }); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const deleteProduct = async (id) => { if (!window.confirm("¿Eliminar este producto?")) return; try { await api.delete(`products/${id}/`); setMessage("Producto eliminado."); loadData(); } catch { setError("No se pudo eliminar el producto."); } };
  const submitCategory = async (event) => { event.preventDefault(); try { await api.post("categories/", { name: categoryName, description: "Categoría creada desde el panel." }); setCategoryName(""); setMessage("Categoría creada."); loadData(); } catch (requestError) { setError(Object.values(requestError.response?.data ?? {}).flat().join(" ") || "No se pudo crear la categoría."); } };

  if (loading) return <Loader label="Cargando administración..." />;
  return <section className="text-neutral-900"><p className="text-sm font-semibold text-amber-700">ADMINISTRACIÓN</p><h1 className="mt-2 font-serif text-3xl font-bold text-neutral-950">Catálogo</h1>{error && <div className="mt-5"><ErrorMessage message={error} onRetry={loadData} /></div>}{message && <p className="mt-5 border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}<div className="mt-7 grid gap-7 lg:grid-cols-[23rem_1fr]"><div className="h-fit border border-neutral-200 bg-white p-5 shadow-sm"><h2 className="font-semibold text-neutral-950">{editingId ? "Editar producto" : "Nuevo producto"}</h2><form className="mt-4 grid gap-3" onSubmit={submitProduct}><input required className="border border-neutral-300 p-2 text-neutral-900 placeholder:text-neutral-500" name="name" onChange={productChange} placeholder="Nombre" value={productForm.name} /><textarea required className="border border-neutral-300 p-2 text-neutral-900 placeholder:text-neutral-500" name="description" onChange={productChange} placeholder="Descripción" value={productForm.description} /><div className="grid grid-cols-2 gap-3"><input required className="border border-neutral-300 p-2 text-neutral-900 placeholder:text-neutral-500" min="0" name="price" onChange={productChange} placeholder="Precio" step="0.01" type="number" value={productForm.price} /><input required className="border border-neutral-300 p-2 text-neutral-900 placeholder:text-neutral-500" min="0" name="stock" onChange={productChange} placeholder="Stock" type="number" value={productForm.stock} /></div><input className="border border-neutral-300 p-2 text-neutral-900 placeholder:text-neutral-500" name="available_sizes" onChange={productChange} placeholder="Tallas: S, M, L, XL" value={productForm.available_sizes} /><p className="-mt-2 text-xs text-neutral-600">Déjalo vacío para accesorios sin talla.</p><select required className="border border-neutral-300 bg-white p-2 text-neutral-900" name="category" onChange={productChange} value={productForm.category}><option value="">Selecciona categoría</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select><button className="bg-neutral-950 p-3 text-sm font-semibold text-white hover:bg-neutral-800" type="submit">{editingId ? "Actualizar producto" : "Crear producto"}</button>{editingId && <button className="text-sm text-neutral-800 underline" onClick={() => { setEditingId(null); setProductForm(blankProduct); }} type="button">Cancelar edición</button>}</form><form className="mt-7 border-t border-neutral-200 pt-5" onSubmit={submitCategory}><h2 className="font-semibold text-neutral-950">Nueva categoría</h2><div className="mt-3 flex gap-2"><input required className="min-w-0 flex-1 border border-neutral-300 p-2 text-neutral-900 placeholder:text-neutral-500" onChange={(event) => setCategoryName(event.target.value)} placeholder="Nombre" value={categoryName} /><button className="border border-neutral-950 px-3 text-sm font-semibold text-neutral-950 hover:bg-neutral-100" type="submit">Agregar</button></div></form></div><div className="overflow-x-auto border border-neutral-200 bg-white shadow-sm"><table className="w-full text-left text-sm text-neutral-800"><thead className="border-b border-neutral-300 bg-neutral-100 text-neutral-700"><tr><th className="p-3">Producto</th><th className="p-3">Categoría</th><th className="p-3">Precio</th><th className="p-3">Stock</th><th className="p-3">Acciones</th></tr></thead><tbody>{products.map((product) => <tr className="border-b border-neutral-200" key={product.id}><td className="p-3 font-medium text-neutral-950">{product.name}</td><td className="p-3">{product.category_name}</td><td className="p-3">S/ {Number(product.price).toFixed(2)}</td><td className="p-3">{product.stock}</td><td className="whitespace-nowrap p-3"><button className="mr-3 font-medium text-blue-700 underline" onClick={() => editProduct(product)} type="button">Editar</button><button className="font-medium text-red-700 underline" onClick={() => deleteProduct(product.id)} type="button">Eliminar</button></td></tr>)}</tbody></table></div></div></section>;
}
