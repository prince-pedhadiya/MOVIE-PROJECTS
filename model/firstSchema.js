const mongoose = require("mongoose")

const Schema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    city: { type: String, required: true },
    image: { type: String, required: true }
})

module.exports = mongoose.model("Student", Schema)