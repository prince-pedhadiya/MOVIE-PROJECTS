const express = require("express")
const port = 1008
const path = require("path")

const app = express()
require("./config/db")

const schema = require("./model/firstSchema")
const multer = require("./middleware/multer")

app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }))

app.use("/uploads", express.static(path.join(__dirname, "uploads")))



app.get("/", async (req, res) => {
    let data = await schema.find({})
    res.render("index", {
        data,
        singleData: null   
    })
})

app.post("/addData", multer, async (req, res) => {
    if (req.file) {
        req.body.image = "uploads/" + req.file.filename
    }
    await schema.create(req.body)
    res.redirect("/")
})



app.get("/deleteData", async (req, res) => {
    await schema.findByIdAndDelete(req.query.id)
    res.redirect("/")
})



app.get("/editData", async (req, res) => {
    let singleData = await schema.findById(req.query.id)
    let data = await schema.find({})

    res.render("index", {
        data,
        singleData   
    })
})


app.post("/updateData", multer, async (req, res) => {
    let id = req.body.id

    if (req.file) {
        req.body.image = "uploads/" + req.file.filename
    }

    await schema.findByIdAndUpdate(id, req.body)
    res.redirect("/")
})


app.listen(port, () => {
    console.log("Server started on port:", port)
})