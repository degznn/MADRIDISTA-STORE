# Madridista Store

Proyecto académico de comercio electrónico para el curso Desarrollo de Aplicaciones Empresariales de TECSUP. La aplicación separa un frontend React de una API REST construida con Django, autenticación JWT y PostgreSQL.

> Madridista Store es una marca conceptual para fines académicos. No utiliza escudos, patrocinadores ni recursos oficiales del Real Madrid.

## Funcionalidades

- Catálogo de productos y filtro por categoría.
- Registro, inicio de sesión y renovación de sesión mediante JWT.
- Carrito de compras administrado con Context API.
- Checkout que calcula el total y valida el stock desde el backend.
- Historial de pedidos por usuario.
- Panel de administración para usuarios con permiso de personal.
- Centro Madridista con Quiz, Leyendas, Historia y News.
- Interfaz responsive con Tailwind CSS, Lucide React y componentes reutilizables.

## Tecnologías

| Capa | Tecnologías |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS v4, Axios, React Router DOM, Lucide React |
| Backend | Python, Django 5, Django REST Framework, SimpleJWT, django-cors-headers |
| Base de datos | PostgreSQL |
| Producción | Gunicorn y variables de entorno con python-decouple |

## URLs de producción

La aplicación está desplegada en AWS con esta arquitectura:

```text
Navegador
   ↓
AWS Amplify + CloudFront (frontend React)
   ↓ HTTPS
CloudFront (API) → Elastic Beanstalk (Django/Gunicorn)
   ↓
Amazon RDS PostgreSQL
```

| Servicio | URL |
| --- | --- |
| Frontend Amplify | <https://main.dkrmtusnhdnda.amplifyapp.com> |
| Frontend personalizado | <https://www.madridistastore.online> |
| API segura | <https://d1cywz5qztbkj1.cloudfront.net/api/> |
| Django Admin | <https://madridista-store-env.eba-me2umbxf.us-east-1.elasticbeanstalk.com/admin/> |

El dominio personalizado depende de que la validación SSL y DNS de Amplify aparezcan como **Available**. El dominio directo de Elastic Beanstalk se utiliza para el backend; la API pública debe consumirse mediante CloudFront para mantener HTTPS.

## Estructura

```text
proyectorm_final_empresariales/
├── backend/
│   ├── server/            # Proyecto Django y aplicaciones REST
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/               # Páginas, componentes, contextos y servicios
│   ├── public/            # Imágenes estáticas del frontend
│   ├── package.json
│   └── .env.example
├── docs/
├── diagrams/
└── screenshots/
```

## Requisitos previos

- Python 3.13 o compatible.
- Node.js 20 o superior.
- PostgreSQL 17 o compatible.
- Git.

## Configuración local

### 1. Backend Django

```powershell
cd backend
Copy-Item .env.example .env
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
cd server
python manage.py migrate
python manage.py loaddata catalogo_inicial
python manage.py runserver
```

Antes de iniciar, complete las credenciales locales de PostgreSQL en `backend/.env`. No suba este archivo al repositorio.

La API queda disponible en `http://127.0.0.1:8000/api/` y el administrador en `http://127.0.0.1:8000/admin/`.

### 2. Frontend React

En otra terminal:

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Abra `http://localhost:5173/` en el navegador. El valor local de `VITE_API_URL` debe apuntar a `http://127.0.0.1:8000/api/`.

### Administración del catálogo

En producción, los productos, categorías, stock, precios e imágenes se administran desde Django Admin. Para acceder se necesita un usuario con permisos de personal:

```text
https://madridista-store-env.eba-me2umbxf.us-east-1.elasticbeanstalk.com/admin/
```

No se deben compartir las credenciales del administrador ni subir archivos `.env` al repositorio.

## Comprobaciones

```powershell
# Backend
cd backend\server
python manage.py check
python manage.py test

# Frontend
cd ../../frontend
npm run build
```

Para probar el flujo completo, registre un usuario, inicie sesión, agregue productos al carrito, complete el checkout y revise el pedido generado en **Mis pedidos**. Los productos y categorías se administran desde Django Admin o desde el panel protegido de la aplicación.

## Validación continua

El repositorio incluye el flujo `.github/workflows/ci.yml`. En cada push a `main`, GitHub Actions ejecuta las pruebas de Django con PostgreSQL, revisa la configuración de producción y compila el frontend con Vite.

## Variables de entorno

Los archivos `backend/.env.example` y `frontend/.env.example` documentan las variables necesarias para desarrollo y para preparación de producción. Mantenga siempre `DEBUG=False`, una clave secreta larga, dominios permitidos y orígenes CORS reales en producción.

## Preparación para producción

El backend incluye Gunicorn, `STATIC_ROOT`, `MEDIA_ROOT`, CORS configurable y cabeceras de seguridad controladas por variables de entorno. Antes de un despliegue real se debe configurar el dominio, HTTPS, PostgreSQL administrado y almacenamiento persistente para archivos multimedia.

Para actualizar el frontend en Amplify:

1. Realice los cambios en `frontend/`.
2. Verifique el proyecto con `npm run build`.
3. Suba los cambios a la rama `main`.
4. Espere a que Amplify finalice la implementación automática.

La variable de producción del frontend debe apuntar a la API HTTPS de CloudFront:

```env
VITE_API_URL=https://d1cywz5qztbkj1.cloudfront.net/api/
```

## Repositorio

Código fuente: [degznn/MADRIDISTA-STORE](https://github.com/degznn/MADRIDISTA-STORE)
