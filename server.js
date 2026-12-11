//Jedrick B Banghal BSIT-B1
//importing necessary modules
require('dotenv').config();
const express = require('express');
const cons = require("cors");
const app = express();
//Creating const for POST we can see the env.
const PORT = process.env.PORT || 3000;

app.use(cons())
app.use(express.json());
//Creating a simple health check endpoint to check if the server is running
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "SIA Banghal Middleware Operational",
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`Banghal's Server running on port ${PORT}`);
});
