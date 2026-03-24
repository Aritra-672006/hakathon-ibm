// const express = require("express");
// const router = express.Router();
// const booking = require("../controllers/bookingController");
// const auth = require("../middleware/auth");
// const role = require("../middleware/role");
// router.post("/book",auth,role("user"),booking.bookSlot);
// router.post("/checkin/:id",auth,role("staff"),booking.checkIn);
// router.post("/checkout/:id",auth,role("staff"),booking.checkOut);
// module.exports = router;

const express = require("express");
const router = express.Router();
const booking = require("../controllers/bookingController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

// router.post("/book", auth, role("user"), booking.bookSlot);
router.post("/book", auth, role("student","teacher"), booking.bookSlot);


router.post("/checkin/:id", auth, role("staff"), booking.checkIn);

router.post("/checkout/:id", auth, role("staff"), booking.checkOut);


router.get("/", auth, role("staff"), booking.getBookings);


module.exports = router;
