// Indicateur de chargement centré avec animation CSS simple
function Spinner({ message = "Chargement..." }) {
  return (
    <div className="state-box" role="status" aria-live="polite">
      <div className="spinner-circle" aria-hidden="true" />
      <p className="state-message">{message}</p>
    </div>
  );
}

export default Spinner;
