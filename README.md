# Frontend - Galería de Imágenes S3

## Descripción
Aplicación React para subir, visualizar y eliminar imágenes en AWS S3 usando presigned URLs.

## Requisitos
- Node.js 18+
- npm o yarn

## Instalación
```bash
npm install
```

## Configuración
1. Copiar `.env.example` a `.env` (opcional)
2. La URL del backend está configurada en `src/services/api.js`

## Ejecutar
```bash
npm run dev
```

Acceder a: http://localhost:5173

## Características
- **Subir imágenes**: Drag & drop o selector de archivos
- **Validación**: Solo JPEG, PNG, WebP, máximo 5MB
- **Galería**: Muestra todas las imágenes del bucket
- **Eliminar**: Botón para eliminar cada imagen

## Estructura
```
src/
├── components/
│   ├── ImageCard.jsx    # Tarjeta individual de imagen
│   ├── ImageList.jsx    # Lista de imágenes
│   └── UploadForm.jsx   # Formulario de subida
├── services/
│   └── api.js           # Comunicación con backend
├── App.jsx              # Componente principal
├── index.css            # Estilos
└── main.jsx             # Entry point
```

## Comunicación con Backend
El frontend nunca tiene credenciales AWS. Usa presigned URLs:
1. Pide URL al backend → Backend genera presigned URL
2. Sube directamente a S3 usando esa URL
3. Lista y elimina también via backend (sin credenciales directas)