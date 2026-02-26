require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
app.use(express.json());

// DB Connection

//task debug for .env
// improve using async and await
async function dbConnection(){
  try{
await mongoose.connect(process.env.DB_URL||"mongodb://127.0.0.1:27017/task")
console.log("Mongoose connected successfully");

  }catch(err){
    console.error("MongoDB connection error:", err);

  }
}
dbConnection();
app.use("/api", taskRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
