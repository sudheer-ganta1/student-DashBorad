const express = require("express");
const app = express();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const route = require("./Routes/MainRoute");
const cors = require("cors");
app.use(cors());
app.use(express.static("public"));

// cinfigyration
dotenv.config();
PORT = process.env.PORT || 5000;
app.use(express.json());

//  momgosse connection

mongoose
  .connect(process.env.MANGO_URL)
  .then(() => {
    console.log(`connected `);
  })
  .catch((err) => {
    console.log(err);
  });

// APP LISTEN
app.use("/url", route);
// sever
app.get("/dashboard", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

//port listren
app.listen(PORT, () => {
  console.log("port is running");
});
