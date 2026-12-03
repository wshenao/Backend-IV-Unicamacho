// Direccion de la API. En local es localhost; desplegada, la URL publica de Render.
const API_URL = location.hostname === 'localhost' || location.hostname === '127.0.0.1'
  ? 'http://localhost:3000'
  : 'https://SU-API.onrender.com';
