const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const User = require("./User");

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
mongoose.connect(process.env.MONGO_URL).then(() => console.log("Connected to DB"))
    .catch((err) => console.log(err.message));





app.post("/api/users", async (req, res) => {
    try {
        const user = req.body;
        const newUser = new User(user);
        const result = await newUser.save();
        res
            .status(201)
            .json({ message: "User created successfully", data: result });
    } catch (error) {
        res.status(500).send(error);
        console.log(error.message);
    }
});


app.get("/api/users", async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ message: "All users", data: users });
    } catch (error) {
        res.status(500).send(error);
        console.log(error.message);
    }
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
