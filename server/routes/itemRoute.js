const express = require("express");
const router = express.Router();
const itemController = require("../controllers/itemController");
const auth = require("../middleware/auth");

// Semua route memerlukan authentication
router.use(auth);

// GET /items - Get semua items
router.get("/", itemController.getAllItems);

// GET /items/:id - Get single item
router.get("/:id", itemController.getItemById);

// POST /items - Create item baru
router.post("/", itemController.createItem);

// PUT /items/:id - Update item
router.put("/:id", itemController.updateItem);

// DELETE /items/:id - Delete item
router.delete("/:id", itemController.deleteItem);

module.exports = router;
