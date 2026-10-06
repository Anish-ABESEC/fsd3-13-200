import express from "express";
import { products } from "./data.js";

const app = express();

app.get("/", (req, res) => {
  res.send(`
    <h1>Home Page</h1>
    <a href="/api/products">Browse Products</a>
  `);
});

app.get("/api/products", (req, res) => {
  const modifiedProducts = products.map(
    ({ reviews, description, ...rest }) => rest,
  );

  res.status(200).json({
    msg: "Product Found!",
    count: modifiedProducts.length,
    data: modifiedProducts,
  });
});

// Keep this route before /api/products/:id so "query" isn't treated as an ID.
app.get("/api/products/query", (req, res) => {
  const { search, limit } = req.query;
  let sortedProducts = [...products];

  if (search) {
    sortedProducts = sortedProducts.filter((item) =>
      item.name.toLowerCase().startsWith(search.toLowerCase()),
    );
  }

  if (limit) {
    sortedProducts = sortedProducts.slice(0, Number(limit));
  }

  if (sortedProducts.length === 0) {
    return res.status(200).json({
      count: 0,
      data: [],
      msg: "No product found!",
    });
  }

  return res.status(200).json({
    count: sortedProducts.length,
    data: sortedProducts,
  });
});

app.get("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const product = products.find((item) => item.id === Number(id));

  if (product) {
    return res.status(200).json({ status: true, data: product });
  }

  return res.status(404).json({
    status: false,
    msg: `Product not found with id: ${id}`,
  });
});

app.use((req, res) => {
  res.status(404).send("Route not found!");
});

app.listen(3333, () => {
  console.log("Server is running on port 3333.");
});