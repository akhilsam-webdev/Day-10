const express = require("express");
const cardModel = require("./models/contactCard.model");
const cors = require("cors")

const app = express();

app.use(express.json());
app.use(cors())

app.post("/api/card", async (req, res) => {
  const {
    name,
    address,
    dob,
    bloodType,
    height,
    weight,
    parents,
    contactOne,
    contactTwo,
  } = req.body;

  const newCard = await cardModel.create({
    name,
    address,
    dob,
    bloodType,
    height,
    weight,
    parents,
    contactOne,
    contactTwo,
  });

  res.status(201).json({
    msg: "new card created suff",
    newCard,
  });
});

app.get("/api/card", async (req, res) => {
  const cards = await cardModel.find();

  res.status(200).json({
    msg: "fetched all cards",
    cards,
  });
});

app.delete("/api/card/:id", async (req, res) => {
  const id = req.params.id;

  const deleteCard = await cardModel.findByIdAndDelete(id);

  res.status(200).json({
    msg: "selected note deleted suff",
    deleteCard,
  });
});

app.patch("/api/card/:id", async (req, res) => {
  const id = req.params.id;

  const update = await cardModel.findByIdAndUpdate(id, {
    name: req.body.name,
  });

  res.status(200).json({
    msg: "update the card",
    update,
  });
});

app.put("/api/card/:id", async (req, res) => {
  const updateAll = await cardModel.findByIdAndUpdate(req.params.id, req.body);

  res.status(200).json({
    msg: "updated all card",
    updateAll,
  });
});

module.exports = app;
