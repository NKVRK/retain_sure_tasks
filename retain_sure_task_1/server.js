import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use('/',userRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: '404 Not Found',
    error: `Invalid URL`,
  });
});

app.listen(process.env.PORT,()=>{
    console.log(`\nServer Running at ${process.env.PORT}.....`);
    console.log('\nLogin/signup to access routes')
})

export default app;