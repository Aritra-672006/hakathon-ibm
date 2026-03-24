

const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({

  slotNumber:Number,

  type:String,

  status:{
    type:String,
    default:"Available"
  }

});

module.exports = mongoose.model("Slot",slotSchema);
