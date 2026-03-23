const mongoose = require("mongoose");

const connectDb = async ()=> {
    try {
        console.log("connecting to database.....");
        await mongoose.connect(process.env.DB_CONNECTION)
        console.log("connection successful 😊😊");
    } catch (error) {
        console.log(error);
    }
}

module.exports = connectDb;