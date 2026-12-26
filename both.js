const express = require("express");
const app = express();
app.get("/both", (req, res) => {
  res.json({ out: eval(req.query.text) });
});
