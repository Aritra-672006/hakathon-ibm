
const Slot = require("../models/Slot");

// Create Slot
exports.createSlot = async (req, res) => {
  try {

    const { slotNumber, type } = req.body;

    // Check duplicate slot
    const existingSlot = await Slot.findOne({ slotNumber });

    if (existingSlot) {
      return res.status(400).json({ message: "Slot already exists" });
    }

    const slot = await Slot.create({
      slotNumber,
      type
    });

    res.status(201).json(slot);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get All Slots
exports.getSlots = async (req, res) => {
  try {

    // const slots = await Slot.find({ isDeleted: false });

    const slots = await Slot.find();

    res.json(slots);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};