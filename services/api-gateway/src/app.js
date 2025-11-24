const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Health
app.get("/health", (req, res) => res.status(200).json({ status: "OK" }));

// Routes
// app.use("/api/v1/xyz", require("./routes/xyz.route"));

app.use(errorHandler);

module.exports = app;
