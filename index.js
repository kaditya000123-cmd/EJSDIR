const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/id/:username", (req, res) => {
  const instadata = require("./data.json");

  res.render("instagram.ejs", { data: instadata });
});

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
