const mongoose = require("mongoose");

let dotenv = require("dotenv")
dotenv.config()

let mongo_db = process.env.mongo_db_url;

mongoose.connect(mongo_db)
.then(() => {
    console.log("Database connected");
})
.catch((err) => {
    console.log("Database not connected");
    console.log(err);
});

module.exports = mongoose;