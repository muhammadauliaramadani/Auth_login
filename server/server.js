const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");

const authRoute = require("./routes/authRoute");
const itemRoute = require("./routes/itemRoute");
const categoryRoute = require("./routes/categoryRoute");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/auth", authRoute);
app.use("/items", itemRoute);
app.use("/categories", categoryRoute);

const PORT = 3000;

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database Tersambung dan Tersinkronisasi....");
    app.listen(PORT, () => {
      console.log(`Server berjalan di port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database tidak tersambung:", err);
  });
