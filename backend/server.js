const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");
const app = express();
app.use(cors());
app.use(express.json());

const products = [
  { id: uuidv4(), name: "Laptop", price: 1000 },
  { id: uuidv4(), name: "Phone", price: 500 },
  { id: uuidv4(), name: "Headphones", price: 200 },
];

//get all products
app.get("/api/products", function (req, res) {
  try {
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Error getting products" });
  }
});

//get product by id
app.get("/api/products/:id", function (req, res) {
  try {
    const id = req.params.id;
    const product = products.find((p) => p.id === id);
    if (!product) {
      return res.status(404).json({ message: "Product Not Found" });
    }
    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: "Error getting product" });
  }
});

//create product
app.post("/api/products", function (req, res) {
  try {
    const newProduct = {
      id: uuidv4(),
      name: req.body.name,
      price: req.body.price,
    };
    products.push(newProduct);
    res.status(201).json({ message: "product added", newProduct });
  } catch (err) {
    res.status(500).json({ message: "Error creating product" });
  }
});

//update product
app.put("/api/products/:id", function (req, res) {
  try {
    const id = req.params.id;
    const updatedProduct = products.find((p) => p.id === id);
    if (!updatedProduct) {
      return res.status(404).json({ message: "Product Not Found" });
    }
    updatedProduct.name = req.body.name ?? updatedProduct.name;
    updatedProduct.price = req.body.price ?? updatedProduct.price;
    res.status(200).json({ message: "product updated", updatedProduct });
  } catch (err) {
    res.status(500).json({ message: "Error updating product" });
  }
});

//delete product
app.delete("/api/products/:id", function (req, res) {
  try {
    const id = req.params.id;
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      return res.status(404).json({ message: "Product not found" });
    }
    products.splice(index, 1);
    res.status(200).json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting product" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
