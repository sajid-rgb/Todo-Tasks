export default function ErrorAlert({ message, onDismiss }) {
  if (!message) return null;
  return (
    <div className="alert" role="alert">
      <span>{message}</span>
      <button type="button" className="link" onClick={onDismiss} aria-label="Dismiss error">
        ✕
      </button>
    </div>
  );
}
