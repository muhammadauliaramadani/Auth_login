const { Item, Category } = require("../models");

// Get semua items milik user yang login
exports.getAllItems = async (req, res) => {
  try {
    const items = await Item.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["id", "name"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single item by ID
exports.getItemById = async (req, res) => {
  try {
    const item = await Item.findOne({
      where: { id: req.params.id, userId: req.user.id },
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["id", "name"],
        },
      ],
    });

    if (!item) {
      return res.status(404).json({ message: "Item tidak ditemukan" });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create item baru
exports.createItem = async (req, res) => {
  try {
    const { name, description, price, stock, categoryId } = req.body;

    const item = await Item.create({
      name,
      description,
      price,
      stock,
      categoryId: categoryId || null,
      userId: req.user.id,
    });

    // Fetch item dengan category
    const newItem = await Item.findByPk(item.id, {
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["id", "name"],
        },
      ],
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update item
exports.updateItem = async (req, res) => {
  try {
    const { name, description, price, stock, categoryId } = req.body;

    const item = await Item.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!item) {
      return res.status(404).json({ message: "Item tidak ditemukan" });
    }

    await item.update({
      name,
      description,
      price,
      stock,
      categoryId: categoryId || null,
    });

    // Fetch item dengan category
    const updatedItem = await Item.findByPk(item.id, {
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["id", "name"],
        },
      ],
    });

    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete item
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!item) {
      return res.status(404).json({ message: "Item tidak ditemukan" });
    }

    await item.destroy();
    res.json({ message: "Item berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
