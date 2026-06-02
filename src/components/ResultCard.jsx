function ResultCard({ resultado, onViewDetail }) {
  return (
    <article className="result-card">
      <div>
        <p className="success-label">Resultado encontrado</p>
        <h2>{resultado.nombre_completo || 'Nombre no disponible'}</h2>
        <p className="dni-line">
          DNI: {resultado.numero || 'No disponible'} -{' '}
          {resultado.codigo_verificacion || 'No disponible'}
        </p>
      </div>

      <button className="secondary-button" type="button" onClick={onViewDetail}>
        Ver ficha completa
      </button>
    </article>
  );
}

export default ResultCard;
