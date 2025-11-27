const express = require('express');
const app = express();
const PORT = 8801;

//script
require('dotenv').config();
app.use(express.json());

app.get('/', (req, res)=>{
    res.send('Hello, World');
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});

//Routes user
const userRoutes = require('./routes/user.routes');
const authRoutes = require('./routes/auth.routes');
app.use('/api/users', userRoutes);
app.use('/api/login', authRoutes);

//Routes product
const productRoutes = require('./routes/product.routes');
app.use('/api/product', productRoutes);

