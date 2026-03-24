// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const slotRoutes = require("./routes/slotRoutes");
// const bookingRoutes = require("./routes/bookingRoutes");

// const app = express();
// app.use(express.json());
// app.use(cors());

// connectDB();

// app.use("/api/auth",authRoutes);
// app.use("/api/slots",slotRoutes);
// app.use("/api/bookings",bookingRoutes);

//     // app.use(express.static(__dirname));
//     app.use(express.static("public"));


// app.listen(5000,()=>{console.log("Server running on port 5000");});
const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const slotRoutes = require("./routes/slotRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

app.use(express.json());
app.use(cors());

connectDB().then(()=>{
  createSlots();
});

// const Slot = require("./models/Slot");

// async function createSlots(){
//   const count = await Slot.countDocuments();

//   if(count === 0){
//     const slots = [];

//     for(let i=1;i<=20;i++){
//       slots.push({slotNumber:i,status:"Available"});
//     }

//     await Slot.insertMany(slots);
//     console.log("Parking slots created");
//   }
// }

const Slot = require("./models/Slot")

async function createSlots(){

const totalSlots = 50

const studentPercent = 60
const teacherPercent = 30
const commonPercent = 10

const studentSlots = Math.floor(totalSlots * studentPercent / 100)
const teacherSlots = Math.floor(totalSlots * teacherPercent / 100)
const commonSlots = totalSlots - studentSlots - teacherSlots

const slots = []

let num = 1

// Student slots
for(let i=0;i<studentSlots;i++){
slots.push({
slotNumber:num++,
type:"student",
status:"Available"
})
}

// Teacher slots
for(let i=0;i<teacherSlots;i++){
slots.push({
slotNumber:num++,
type:"teacher",
status:"Available"
})
}

// Common slots
for(let i=0;i<commonSlots;i++){
slots.push({
slotNumber:num++,
type:"common",
status:"Available"
})
}

await Slot.deleteMany()

await Slot.insertMany(slots)

console.log("Slots created automatically")

}



// Serve API routes
app.use("/api/auth", authRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/bookings", bookingRoutes);

// Serve static frontend files
app.use(express.static(path.join(__dirname, "public"))); // <--- This line

// Fallback for SPA / unknown routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
