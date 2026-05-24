import express from 'express'
import mongoose from 'mongoose';
import User from './models/user';
import Card from './models/card';
import userRoutes from './routes/users';

const PORT = 3000
const app = express()


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
mongoose.connect('mongodb://localhost:27017/mestodb')

app.listen(PORT, () => {
  console.log('Hello world')
})

