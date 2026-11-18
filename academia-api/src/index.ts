import 'dotenv/config';
import express from 'express';
import courseRoutes from './routes/course.routes';
import instructorRoutes from './routes/instructor.routes';
import authRoutes from './routes/auth.routes';
import { errorMiddleware, notFoundMiddleware } from './middlewares/error.middleware';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/auth', authRoutes);
app.use('/courses', courseRoutes);
app.use('/instructors', instructorRoutes);

// Siempre AL FINAL: Express ejecuta los middlewares en el orden en que se declaran.
app.use(notFoundMiddleware); // ninguna ruta respondio -> 404 en JSON
app.use(errorMiddleware);    // cualquier error de cualquier ruta termina aqui

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
