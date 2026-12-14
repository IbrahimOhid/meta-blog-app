import express from "express";
import mongoose from "mongoose"

const app = express();
const port = 3000;

// mongoose configuration
async function main() {
  await mongoose.connect(
    "mongodb+srv://icoxtechnologies_db_user:NaL7pIlF31JpFnBp@cluster0.82y2qnf.mongodb.net/",
  ); 
}

main().then(()=> console.log("MongoDb Connected")).catch((err) => console.log(err)); 

app.get("/", (req, res) => {
  res.send("Hello World!");   
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
// icoxtechnologies_db_user
// NaL7pIlF31JpFnBp