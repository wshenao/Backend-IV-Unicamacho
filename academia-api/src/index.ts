import 'dotenv/config'; // siempre primero: carga el .env antes que todo lo demas
import { app } from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
