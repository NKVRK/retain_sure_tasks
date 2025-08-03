import express, { json } from 'express';
import urlRoutes from './routes/urlRoutes.js';

const app = express();
app.use(json());

app.use('/', urlRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

export default app;