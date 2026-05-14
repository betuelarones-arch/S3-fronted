import { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function ImageCard({ imageKey, imageUrl: providedUrl, onDelete }) {
  const [imageUrl, setImageUrl] = useState(providedUrl || null);
  const [loading, setLoading] = useState(!providedUrl);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (providedUrl) {
      setImageUrl(providedUrl);
      setLoading(false);
      return;
    }

    const fetchUrl = async () => {
      try {
        const { url } = await api.getViewUrl(imageKey);
        setImageUrl(url);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUrl();
  }, [imageKey, providedUrl]);

  const handleDelete = async () => {
    if (!confirm('Eliminar esta imagen?')) return;
    setDeleting(true);
    try {
      await api.deleteImage(imageKey);
      onDelete(imageKey);
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="image-card">
      <div className="image-preview">
        {loading && (
          <div className="image-loader">
            <div className="spinner"></div>
          </div>
        )}
        {error && (
          <div className="image-loader" style={{ color: '#f43f5e' }}>
            Error
          </div>
        )}
        {imageUrl && (
          <img
            src={imageUrl}
            alt={imageKey}
            onLoad={() => setLoading(false)}
            onError={() => {
              setLoading(false);
              setError('Error al cargar');
            }}
          />
        )}
      </div>
      <div className="image-info">
        <span className="image-name" title={imageKey}>{imageKey}</span>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="delete-btn"
        >
          {deleting ? 'Eliminando...' : 'Eliminar'}
        </button>
      </div>
    </div>
  );
}