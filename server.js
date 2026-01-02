const express = require('express');
const connectdb = require('./config/connectdb');
const cors = require('cors');
const app = express();

app.use(cors());
connectdb();
const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=> {
    console.log(`Server running on port ${PORT}`);
});