import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
import cors from "cors"
import { blogRouters } from "./src/routes/blog.routes.js";

const app = express();
const port = 3000

const uri = process.env.DB_URL
// middleware
app.use(express.json())
app.use(cors())

// router
app.use("/blogs", blogRouters)

// mongoose configuration
async function main() {
  await mongoose.connect(uri); 
  app.get("/", (req, res) => {
    res.send("Hello World!"); 
  });
} 

main()
  .then(() => console.log("MongoDb Connected"))
  .catch((err) => console.log(err));



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

