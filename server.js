const express = require("express");
const app = express();
app.get("/lamp", (req, res) => {
  res.json({ lamp: "desk" });
});
app.get("/find", (req, res) => {
  res.json({ found: eval(req.query.text) });
});
