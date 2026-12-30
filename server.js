const express = require("express");
const ticketRoutes = require("./routes/ticketroutes");
const logger = require("./middleware/logger");

const app = express();
const PORT = 3001;

app.use(logger);
app.use(express.json());

app.use("/tickets", ticketRoutes);


app.get("/", (req, res) => {
    res.send("ResolveIT API is running");
});

app.listen(PORT, () => {
    console.log("iş buliyim amin " + PORT);
});