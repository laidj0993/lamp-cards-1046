const express = require("express");
const app = express();
app.get("/both-twin", (req, res) => {
  res.json({ out: eval(req.query.text) });
});
