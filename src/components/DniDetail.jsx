const getInitials = (resultado) => {
  const nombres = resultado?.nombres?.trim().split(/\s+/) || [];
  const apellido = resultado?.apellido_paterno?.trim();
  const first = nombres[0]?.[0] || '';
  const second = apellido?.[0] || nombres[1]?.[0] || '';

  return `${first}${second}`.toUpperCase() || 'DNI';
};

const valueOrFallback = (value) => value || 'No disponible';

function DetailSection({ title, items }) {
  return (
    <section className="detail-section">
      <h3>{title}</h3>
      <dl>
        {items.map((item) => (
          <div className="detail-row" key={item.label}>
            <dt>{item.label}</dt>
            <dd>{valueOrFallback(item.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function DniDetail({ resultado, onBack, onNewSearch }) {
  if (!resultado) {
    return (
      <section className="detail-card empty-detail">
        <h1>Ficha del titular</h1>
        <p>No hay información seleccionada.</p>
        <button className="primary-button" type="button" onClick={onNewSearch}>
          Nueva consulta
        </button>
      </section>
    );
  }

  return (
    <section className="detail-card" aria-label="Ficha DNI">
      <header className="detail-header">
        <p className="eyebrow">Ficha DNI</p>
        <h1>Ficha del titular</h1>
        <div className="avatar" aria-hidden="true">
          {getInitials(resultado)}
        </div>
        <h2>{valueOrFallback(resultado.nombre_completo)}</h2>
        <p>
          DNI: {valueOrFallback(resultado.numero)} -{' '}
          {valueOrFallback(resultado.codigo_verificacion)}
        </p>
      </header>

      <div className="detail-grid">
        <DetailSection
          title="Identificación"
          items={[
            { label: 'Número de DNI', value: resultado.numero },
            { label: 'Código de verificación', value: resultado.codigo_verificacion }
          ]}
        />

        <DetailSection
          title="Datos personales"
          items={[
            { label: 'Nombres', value: resultado.nombres },
            { label: 'Apellido paterno', value: resultado.apellido_paterno },
            { label: 'Apellido materno', value: resultado.apellido_materno }
          ]}
        />

        <DetailSection
          title="Dirección"
          items={[
            { label: 'Dirección', value: resultado.direccion },
            { label: 'Dirección completa', value: resultado.direccion_completa }
          ]}
        />

        <DetailSection
          title="Ubigeo"
          items={[
            { label: 'Ubigeo RENIEC', value: resultado.ubigeo_reniec },
            { label: 'Ubigeo SUNAT', value: resultado.ubigeo_sunat }
          ]}
        />
      </div>

      <div className="detail-actions">
        <button className="ghost-button" type="button" onClick={onBack}>
          Volver
        </button>
        <button className="primary-button" type="button" onClick={onNewSearch}>
          Nueva consulta
        </button>
      </div>
    </section>
  );
}

export default DniDetail;
