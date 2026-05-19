const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Lead = require("./models/Lead");

const app = express();

app.use(cors());
app.use(express.json());

/* -----------------------------
   MongoDB Connection
----------------------------- */

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});

/* -----------------------------
   Routes
----------------------------- */

// Test Route
app.get("/", (req, res) => {
  res.send("CRM Backend Running");
});

/* -----------------------------
   GET ALL LEADS
----------------------------- */

app.get("/api/leads", async (req, res) => {

  try {

    const leads = await Lead.find();

    res.json(leads);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

/* -----------------------------
   ADD NEW LEAD
----------------------------- */

app.post("/api/leads", async (req, res) => {

  try {

    const newLead = new Lead(req.body);

    const savedLead = await newLead.save();

    res.status(201).json(savedLead);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

/* -----------------------------
   DELETE LEAD
----------------------------- */

app.delete("/api/leads/:id", async (req, res) => {

  try {

    await Lead.findByIdAndDelete(req.params.id);

    res.json({
      message: "Lead Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

/* -----------------------------
   UPDATE STATUS
----------------------------- */

app.put("/api/leads/:id", async (req, res) => {

  try {

    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedLead);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

/* -----------------------------
   Start Server
----------------------------- */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});