import { useState } from 'react';
import { api } from '../services/api';

export default function UploadForm({ onUploadComplete }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  const MAX_SIZE_MB = 5;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Tipo de archivo no permitido. Solo se aceptan JPEG, PNG y WebP');
      return;
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError('Archivo demasiado grande. Máximo 5MB');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { uploadUrl, key } = await api.getUploadUrl(file.name, file.type, file.size);
      await api.uploadFile(uploadUrl, file);
      setFile(null);
      document.querySelector('.file-input').value = '';
      onUploadComplete(key);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-section">
      <h2 className="upload-title">Subir nueva imagen</h2>
      <form onSubmit={handleSubmit} className="upload-form">
        <div className="file-input-wrapper">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setFile(e.target.files[0])}
            className="file-input"
          />
        </div>
        <button
          type="submit"
          disabled={!file || loading}
          className="upload-btn"
        >
          {loading ? 'Subiendo...' : 'Subir imagen'}
        </button>
      </form>
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
    </div>
  );
}