import { useState } from 'react';
import UploadForm from './components/UploadForm';
import ImageList from './components/ImageList';

export default function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [imageCount, setImageCount] = useState(0);

  const handleUploadComplete = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleImageDeleted = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleImageCountChange = (count) => {
    setImageCount(count);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">+</div>
            <span className="logo-text">Galeria de Imagenes</span>
          </div>
        </div>
      </header>
      <main className="main">
        <UploadForm onUploadComplete={handleUploadComplete} />
        <ImageList
          refreshTrigger={refreshTrigger}
          onImageDeleted={handleImageDeleted}
          onImageCountChange={handleImageCountChange}
        />
      </main>
    </div>
  );
}