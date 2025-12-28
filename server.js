const express = require("express");
const app = express();

app.use(express.static("public"))

app.get("/", function (request, response) {
  response.sendFile(__dirname + "/views/index.html");
});

app.listen(3000, function () {
  console.log("App is working!");
});

app.get("/about", function (request, response) {
  console.log(__dirname);
  response.sendFile(__dirname + "/views/about.html");
});
