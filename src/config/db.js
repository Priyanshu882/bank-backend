const mongoose = require("mongoose");

function connectToDb() {
    mongoose.connect(process.env.MONGO_URL)
        .then(() => {
            console.log("connected to Database")
        }).catch((err) => {
            console.log("unable to connect to database:", err);
            process.exit(1);
        })
}

module.exports = connectToDb;