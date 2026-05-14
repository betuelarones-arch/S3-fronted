const BASE_URL = 'http://localhost:3000/api';

export const api = {
  async getImages() {
    const response = await fetch(`${BASE_URL}/images`);
    if (!response.ok) throw new Error('Error al obtener imágenes');
    return response.json();
  },

  async getUploadUrl(fileName, contentType, sizeBytes) {
    const response = await fetch(`${BASE_URL}/upload-url`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName, contentType, sizeBytes })
    });
    if (!response.ok) throw new Error('Error al obtener URL de subida');
    return response.json();
  },

  async uploadFile(uploadUrl, file) {
    const response = await fetch(uploadUrl, {
      method: 'PUT',
      headers: { 'Content-Type': file.type },
      body: file
    });
    if (!response.ok) throw new Error('Error al subir archivo');
  },

  async getViewUrl(key) {
    const response = await fetch(`${BASE_URL}/view-url/${key}`);
    if (!response.ok) throw new Error('Error al obtener URL de visualización');
    return response.json();
  },

  async deleteImage(key) {
    const response = await fetch(`${BASE_URL}/images/${key}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Error al eliminar imagen');
  }
};