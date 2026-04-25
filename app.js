const express = require("express");
const app = express();
require("./config/db")

app.use(express.json());

const routes = require("./routes/routes");
app.use("/api", routes);

app.listen(3000,() => {
    console.log("servidor corriendo en puerto 3000");
});