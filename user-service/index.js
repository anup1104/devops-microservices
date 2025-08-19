const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3001;


const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://20anuppatel:YYVrvSYBr3pEkvmc@cluster0.nezdubt.mongodb.net/micro";
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("User Service connected to MongoDB Atlas"))
    .catch(err => console.error("MongoDB connection error:", err));


const userSchema = new mongoose.Schema({
    name: String,
    email: String
});
const User = mongoose.model('User', userSchema);

// Routes
app.get('/users', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

app.listen(PORT, () => {
    console.log(`User Service running on port ${PORT}`);
});
