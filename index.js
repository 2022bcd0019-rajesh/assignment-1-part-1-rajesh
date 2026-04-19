const express = require("express");
const bodyParser = require("body-parser");
const predictRisk = require("./services/predictRisk");
const predictWithML = require("./services/mlPredict");

const app = express();
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Churn Prediction API Running");
});

/*
app.post("/predict-risk", (req, res) => {
  const input = req.body;

  console.log("Incoming request:", input);

  const result = predictRisk(input);

  res.json({
    risk: result,
  });
}); */

app.post("/predict-risk", async (req, res) => {
  try {
    const result = await predictWithML(req.body);

    res.json({
      prediction: result
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error in prediction");
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});