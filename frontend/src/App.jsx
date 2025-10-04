import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    await axios.post('http://localhost:8000/upload-image/', formData);
    const res = await axios.post('http://localhost:8000/analyze-image/', formData);
    setResult(res.data);
    setLoading(false);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Dashboard de Análise de Imagens de Drone com IA</h1>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Processando...' : 'Enviar e Analisar'}
      </button>
      {result && (
        <div style={{ marginTop: 20 }}>
          <h2>Resultado da Análise</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
