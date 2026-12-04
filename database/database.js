const mongoose = require('mongoose');
const { error } = require('node:console');
const URI = process.env.MONGODB_URI;

exports.mongooseDB = mongoose.connect(URI)
.then(()=>{
    console.log(`Connected to Database Successfull`)
})
.catch(()=>{
    console.log(`Error connecting to Database`, error.message)
})
