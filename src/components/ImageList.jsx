import { useState, useEffect } from 'react';
import { api } from '../services/api';
import ImageCard from './ImageCard';

export default function ImageList({ refreshTrigger, onImageDeleted, onImageCountChange }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchImages = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getImages();
      setImages(data.images || []);
      onImageCountChange?.(data.images?.length || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, [refreshTrigger]);

  const handleDelete = (key) => {
    setImages(prev => prev.filter(img => img.key !== key));
    onImageDeleted();
  };

  if (loading) {
    return (
      <div className="images-section">
        <h2 className="section-title">Mis Imagenes</h2>
        <div className="loading-state">
          <div className="spinner-large"></div>
          <p>Cargando imagenes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="images-section">
        <h2 className="section-title">Mis Imagenes</h2>
        <div className="error-state">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="images-section">
        <h2 className="section-title">Mis Imagenes</h2>
        <div className="empty-state">
          <div className="empty-icon">+</div>
          <p>No hay imagenes aun</p>
          <p style={{ fontSize: '14px', marginTop: '8px', color: '#71717a' }}>Sube una imagen para comenzar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="images-section">
      <h2 className="section-title">
        Mis Imagenes
        <span className="stat-badge">{images.length}</span>
      </h2>
      <div className="image-grid">
        {images.map((image) => (
          <ImageCard
            key={image.key}
            imageKey={image.key}
            imageUrl={image.url}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}