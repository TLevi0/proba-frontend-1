import express from 'express';
import cors from 'cors';
const app = express();
const port = 7242;
app.use(cors());
app.use(express.json());
let products = [
  { id: 1, name: "Termék 1", price: 1000 },
  { id: 2, name: "Termék 2", price: 2000 },
  { id: 3, name: "Termék 3", price: 3000 }
];

app.get('/api/Products', (req, res) => {
  res.json(products);
});

app.get('/api/Products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  product ? res.json(product) : res.status(404).json({ message: 'Product not found' });
});

app.post('/api/Products', (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/Products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  if (productIndex !== -1) {
    products[productIndex] = { id, ...req.body };
    res.json(products[productIndex]);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.delete('/api/Products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  if (productIndex !== -1) {
    products.splice(productIndex, 1);
    res.status(204).end();
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.listen(port, () => {
  console.log(`Server running at https://localhost:${port}`);
});