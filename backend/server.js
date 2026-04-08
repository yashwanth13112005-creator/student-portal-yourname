const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

const FILE = "data.json";

// serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// GET API
app.get("/api/data", (req, res) => {
    fs.readFile(FILE, (err, data) => {
        if (err) return res.json([]);
        res.json(JSON.parse(data));
    });
});

// POST API
app.post("/api/data", (req, res) => {
    const newData = req.body;

    fs.readFile(FILE, (err, data) => {
        let json = [];
        if (!err) json = JSON.parse(data);

        json.push(newData);

        fs.writeFile(FILE, JSON.stringify(json, null, 2), () => {
            res.json({message:"saved"});
        });
    });
});

// home
app.get("/", (req,res)=>{
    res.sendFile(path.join(__dirname,"../frontend/index.html"));
});

app.listen(3000, ()=>console.log("http://localhost:3000"));