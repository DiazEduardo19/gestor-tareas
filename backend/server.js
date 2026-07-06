const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const tasksRoutes = require('./routes/tasks');
app.use('/tasks', tasksRoutes);

app.listen(4000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});

