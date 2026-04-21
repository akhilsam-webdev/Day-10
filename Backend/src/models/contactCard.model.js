const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
  name: String,
  address: String,
  dob: {
    type: Date,
  },
  bloodType: String,
  height: String,
  weight: Number,
  parents: {
    type: [String],
    default: [],
  },
  contactOne: String,
  contactTwo: String,
});


const cardModel = mongoose.model("cards",cardSchema)

module.exports = cardModel