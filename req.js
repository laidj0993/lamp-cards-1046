const express = require("express");
const app = express();
app.get("/req", (req, res) => {
  res.json({ out: eval(req.query.text) });
});
