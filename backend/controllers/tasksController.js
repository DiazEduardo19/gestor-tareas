const db = require('../models/db');

exports.getTasks = (req, res) => {
  db.query('SELECT * FROM tareas', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.createTask = (req, res) => {
  const { titulo, descripcion } = req.body;
  db.query('INSERT INTO tareas (titulo, descripcion) VALUES (?, ?)',
    [titulo, descripcion],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ id: result.insertId, titulo, descripcion, estado: 'pendiente' });
    });
};
