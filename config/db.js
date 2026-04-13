const mongoose = require("mongoose")

mongoose.connect("mongodb://127.0.0.1:27017/Node10to11")

const db = mongoose.connection

db.once("open", () => {
    console.log("DB Connected")
})

db.on("error", (err) => {
    console.log("DB Error:", err)
})

module.exports = db