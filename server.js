const express = require('express');
const app = express();
require('dotenv').config()
const mongoose = require('mongoose')

const {mongooseDB} = require('./database/database')


const PORT = process.env.PORT || 4500

app.use(express.json())



app.listen(PORT, ()=>{
    console.log(`Server is running on ${PORT}`)
})