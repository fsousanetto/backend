import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import dotenv from 'dotenv';

import router from './routes/routes.js';

dotenv.config();

const PORT = process.env.PORT || 3333;

const app = express();
app.use(cors({
    origin: [
        'http://localhost:4200',
        'http://localhost:3000'
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Skip-Interceptor']
}))
app.use(express.json());
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));

app.use('/api', router);

app.get('/', (req, res) => {
    res.send('Organizer API running!');
});

app.listen(PORT, () => console.log(`Server started on port http://localhost:${PORT} 🚀`));