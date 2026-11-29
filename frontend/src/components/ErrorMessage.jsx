export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="border border-red-200 bg-red-50 p-5 text-center text-sm text-red-800">
      <p>{message}</p>
      {onRetry && (
        <button className="mt-3 underline" onClick={onRetry} type="button">
          Reintentar
        </button>
      )}
    </div>
  );
}
