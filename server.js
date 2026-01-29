const express = require("express");
const app = express();
const tokenRoutes = require("./routes/tokenRoutes");

app.use(express.json());
app.use("/tokens", tokenRoutes);

app.listen(3000, () => {
  console.log("OPD Token Engine running on port 3000");
});
