const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// GET all items OR filter by status
router.get("/", async (req, res) => {
  try {
    const { status } = req.query;

    let items;
    if (status) {
      items = await Item.find({ status });
    } else {
      items = await Item.find();
    }

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - create new item
router.post("/", async (req, res) => {
  try {
    const item = new Item(req.body);
    const savedItem = await item.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT - update item by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - remove item
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
