const express = require("express");
const cors = require("cors");
const connectDB = require("./model/dbcon");
const fileRoutes = require("./routes/routes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/files", fileRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
