import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from "./config/db.js";
import productRoutes from "./routes/product.routes.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json()); // allows us to accept JSON data in the req.body

app.use("/api/products", productRoutes);

app.get('/', (req, res) => {
    res.send('Server is ready');
});

app.listen(5000, () => {
    connectDB()
    console.log("Server is running at http://localhost:" + PORT);
})

// QiJf6yP0b6gCZYHO

// mongodb+srv://didhatesumit:<db_password>@cluster0.2sblgng.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0