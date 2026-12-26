const express = require("express");
const app = express();
app.get("/mine-twin", (req, res) => {
  res.json({ out: eval(req.query.text) });
});
