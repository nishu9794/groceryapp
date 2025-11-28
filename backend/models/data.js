const mongoose = require('mongoose')

const tt = new mongoose.Schema({
    name: String,
    title: String,
    price: Number,
    category: String,
    img: String,
}) 
 const bk = mongoose.model("bk", tt)

 module.exports =bk