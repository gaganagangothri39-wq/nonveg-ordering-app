const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

require("dotenv").config();

// IMPORT ROUTES

const userRoutes = require("./routes/userRoutes");

const foodRoutes = require("./routes/foodRoutes");

// APP

const app = express();

// MIDDLEWARE

app.use(cors());

app.use(express.json());

// ROUTES

app.use("/api/users", userRoutes);

app.use("/api/foods", foodRoutes);

// DATABASE CONNECTION

mongoose.connect(process.env.MONGO_URL)

.then(() => {

console.log("MongoDB Connected");

})

.catch((err) => {

console.log(err);

});

// TEST ROUTE

app.get("/", (req, res) => {

res.send("Backend Running 🚀");

});

// SERVER

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

console.log(`Server Running On ${PORT}`);

});
