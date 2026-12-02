import 'dotenv/config'; // siempre primero: carga el .env antes que todo lo demas
import { app } from './app';

// Si falta una variable, la API no arranca y dice cual falta.
for (const name of ['DATABASE_URL', 'JWT_SECRET']) {
  if (!process.env[name]) {
    console.error(`Falta la variable de entorno ${name}. Revise el archivo .env (o el panel de Render).`);
    process.exit(1);
  }
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
