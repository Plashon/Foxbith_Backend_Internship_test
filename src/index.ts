import express from "express";
import orderRoutes from "./routes/order.routes";

const app = express();
app.use(express.json());

app.use("/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("<h1>this is API for Fixbith's internship test</h1>");
});
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
