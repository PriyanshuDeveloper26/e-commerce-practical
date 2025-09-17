const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const ordersRoute = require("./routes/orders");
const errorHandler = require("./middleware/errorHandler");

dotenv.config();
connectDB();


const app = express();
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// API routes
app.use("/api/orders", ordersRoute);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
