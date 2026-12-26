const express = require("express");
const app = express();
app.get("/early-twin", (req, res) => {
  res.json({ out: eval(req.query.text) });
});
