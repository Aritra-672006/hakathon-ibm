const Booking = require("../models/Booking");
const Slot = require("../models/Slot");

/* BOOK SLOT */
exports.bookSlot = async (req, res) => {
  try {

    const { slotId } = req.body;

    const existing = await Booking.findOne({
      userId: req.user.id,
      status: { $in: ["Booked", "Active"] }
    });

    if (existing) {
      return res.json({ message: "You already have an active booking" });
    }

    const slot = await Slot.findById(slotId);

    if (!slot || slot.status !== "Available") {
      return res.json({ message: "Slot not available" });
    }

    if (req.user.role === "student" && slot.type === "teacher") {
    return res.json({ message: "Students cannot book teacher slots" });
   }

   if (req.user.role === "teacher" && slot.type === "student") {
    return res.json({ message: "Teachers cannot book student slots" });
   }

    const booking = await Booking.create({
      userId: req.user.id,
      slotId,
      status: "Booked"
    });

    slot.status = "Booked";
    await slot.save();

    res.json({ message: "Slot booked successfully", booking });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



/* STAFF VIEW BOOKINGS */
exports.getBookings = async (req, res) => {
  try {

    const bookings = await Booking.find()
      .populate("userId", "name")
      .populate("slotId", "slotNumber status");

    res.json(bookings);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



/* CHECK IN */
exports.checkIn = async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.json({ message: "Booking not found" });
    }

    if (booking.status !== "Booked") {
      return res.json({ message: "Already checked in or completed" });
    }

    booking.status = "Active";
    await booking.save();

    const slot = await Slot.findById(booking.slotId);

    if (slot) {
      slot.status = "Occupied";
      await slot.save();
    }

    res.json({ message: "Vehicle Checked In" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



/* CHECK OUT */
exports.checkOut = async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.json({ message: "Booking not found" });
    }

    if (booking.status !== "Active") {
      return res.json({ message: "Vehicle not checked in yet" });
    }

    booking.status = "Completed";
    await booking.save();

    const slot = await Slot.findById(booking.slotId);

    if (slot) {
      slot.status = "Available";
      await slot.save();
    }

    res.json({
      message: "Vehicle Checked Out",
      bill: 20
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};