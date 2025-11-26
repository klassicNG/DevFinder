import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.port || 3000;

app.use(cors());

app.get("/greeting/:name", (req, res) => {
  const name = req.params.name;

  res.send(`Hello ${name}`);
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
