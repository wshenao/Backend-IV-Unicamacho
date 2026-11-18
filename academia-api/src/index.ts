import 'dotenv/config';
import express  from 'express';
import courseRoutes from './routes/course.routes';
import instructorRoutes from './routes/instructor.routes';
import authRoutes from './routes/auth.routes';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;


app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok'});
});

app.use('/auth', authRoutes)
app.use('/courses', courseRoutes);
app.use('/instructors', instructorRoutes);


app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
