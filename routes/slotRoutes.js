
const express = require("express");
const router = express.Router();

const slotController = require("../controllers/slotController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const Slot = require("../models/Slot");

/* Create slot (admin only) */
router.post("/create", auth, role("admin"), slotController.createSlot);

/* Get all slots */
router.get("/", auth, slotController.getSlots);

/* Mark slot free */
router.put("/free/:id", auth, role("staff"), async (req,res)=>{

  const slot = await Slot.findById(req.params.id);

  slot.status = "Available";

  await slot.save();

  res.json({message:"Slot marked free"});
});

module.exports = router;
