const express = require('express');
const app = express();

const cors = require('cors');
app.use(cors());

app.use(express.json());
app.use(express.static(__dirname));

let users = [
  { id: 1, name: 'Meghana', age: 22 },
  { id: 2, name: 'Yamini', age: 23 }
];

app.get('/users', (req, res) => {
  res.json(users);
});
app.post('/users', (req, res) => {
  const { name, age } = req.body;
  if (!name || !age) {
    return res.status(400).json({ message: "Name and age required" });
  }
  const newUser = {
    id: users.length + 1,
    name,
    age
  };

  users.push(newUser);

  res.status(201).json(newUser);
});
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age } = req.body;

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (name) user.name = name;
  if (age) user.age = age;

  res.json(user);
});
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const deletedUser = users.splice(index, 1);

  res.json({ message: "User deleted", user: deletedUser });
});
app.listen(3000, () => {
  console.log('Server running on port 3000');
});