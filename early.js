const express = require("express");
const app = express();
app.get("/early", (req, res) => {
  res.json({ out: eval(req.query.text) });
});
