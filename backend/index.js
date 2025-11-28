const express = require("express");
const app = express();
let port = 4001;
const cors = require("cors");
const bk = require("./models/data.js");
const mongoose = require("mongoose");

main().catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/book");
}

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send(" kam thik h");
});

app.get('/data', (req, res) => {
  bk.find()
    .then(resu => {
      res.json(resu); // Send the fetched results as JSON
    })
    .catch(err => {
      console.error(err); // Log the error on the server
      res.status(500).json({ error: 'Failed to fetch data' }); // Send an error response
    });
});

app.listen(port, () => { // Call app.listen() only once
  console.log("server done");
});