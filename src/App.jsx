import { useState } from 'react';
import AlertMessage from './components/AlertMessage.jsx';
import DniDetail from './components/DniDetail.jsx';
import DniSearch from './components/DniSearch.jsx';
import ResultCard from './components/ResultCard.jsx';

const API_URL = 'https://api.json.pe/api/dni';
const TOKEN = import.meta.env.VITE_JSON_PE_TOKEN;

function App() {
  const [dni, setDni] = useState('');
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [vistaDetalle, setVistaDetalle] = useState(false);

  const validarDni = () => {
    if (!/^\d{8}$/.test(dni)) {
      return 'El DNI debe tener 8 dígitos';
    }

    return '';
  };

  const consultarDni = async (event) => {
    event.preventDefault();

    const mensajeValidacion = validarDni();
    if (mensajeValidacion) {
      setError(mensajeValidacion);
      setResultado(null);
      setVistaDetalle(false);
      return;
    }

    if (!TOKEN) {
      setError('Configura VITE_JSON_PE_TOKEN en un archivo .env para consultar la API.');
      setResultado(null);
      setVistaDetalle(false);
      return;
    }

    setLoading(true);
    setError('');
    setResultado(null);
    setVistaDetalle(false);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ dni })
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.data) {
        throw new Error(data.message || 'No se encontraron datos para el DNI ingresado.');
      }

      setResultado(data.data);
    } catch (fetchError) {
      setError(fetchError.message || 'Ocurrió un problema al consultar. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleDniChange = (value) => {
    setDni(value.replace(/\D/g, '').slice(0, 8));
    setError('');
  };

  const nuevaConsulta = () => {
    setDni('');
    setResultado(null);
    setError('');
    setVistaDetalle(false);
  };

  return (
    <main className="app-shell">
      {!vistaDetalle ? (
        <section className="search-layout" aria-label="Consulta de DNI">
          <DniSearch
            dni={dni}
            loading={loading}
            onDniChange={handleDniChange}
            onSubmit={consultarDni}
          />

          <AlertMessage type="info">
            Usa esta consulta de forma responsable. Esta demo no guarda resultados y, en un
            proyecto real, el token debe protegerse con un backend intermedio.
          </AlertMessage>

          {error && <AlertMessage type="error">{error}</AlertMessage>}

          {resultado && (
            <ResultCard resultado={resultado} onViewDetail={() => setVistaDetalle(true)} />
          )}
        </section>
      ) : (
        <DniDetail
          resultado={resultado}
          onBack={() => setVistaDetalle(false)}
          onNewSearch={nuevaConsulta}
        />
      )}
    </main>
  );
}

export default App;
