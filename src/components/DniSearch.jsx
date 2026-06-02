function DniSearch({ dni, loading, onDniChange, onSubmit }) {
  return (
    <form className="search-card" onSubmit={onSubmit}>
      <header className="hero-header">
        <div className="document-icon" aria-hidden="true">
          <span />
        </div>
        <p className="eyebrow">Consulta de DNI</p>
        <h1>Consulta DNI Perú</h1>
        <p>Busca información validada mediante número de DNI</p>
      </header>

      <label className="field-group" htmlFor="dni">
        <span>DNI</span>
        <input
          id="dni"
          name="dni"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength="8"
          placeholder="27427864"
          value={dni}
          onChange={(event) => onDniChange(event.target.value)}
          aria-describedby="dni-help"
        />
      </label>

      <p id="dni-help" className="field-help">
        Ingresa exactamente 8 dígitos. No se permiten letras.
      </p>

      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? 'Consultando...' : 'Consultar'}
      </button>
    </form>
  );
}

export default DniSearch;
