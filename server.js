const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Test route (checks if server is alive)
app.get("/", (req, res) => {
  res.send("WhatsApp Bot is running 🚀");
});

// WhatsApp will send messages here
app.post("/webhook", (req, res) => {
  console.log("Incoming message:", req.body);

  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});