const express = require("express");
const app = express();
app.get("/plug", (req, res) => {
  res.json({ out: eval(req.query.text) });
});
