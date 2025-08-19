const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3002;

const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://20anuppatel:YYVrvSYBr3pEkvmc@cluster0.nezdubt.mongodb.net/micro";
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("Product Service connected to MongoDB Atlas"))
    .catch(err => console.error("MongoDB connection error:", err));


const productSchema = new mongoose.Schema({
    name: String,
    price: Number
});
const Product = mongoose.model('Product', productSchema);

app.get('/products', async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

app.listen(PORT, () => {
    console.log(`🚀 Product Service running on port ${PORT}`);
});
