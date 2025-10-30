const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const conexion = require('./db/conexion');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// ✅ Obtener todos los gastos
app.get('/gastos', (req, res) => {
  conexion.query('SELECT * FROM gastos', (err, resultados) => {
    if (err) return res.status(500).send(err);
    res.json(resultados);
  });
});

// ✅ Agregar un gasto
app.post('/gastos', (req, res) => {
    const { descripcion, monto, fecha } = req.body;
  
    // ✅ Validaciones básicas del backend
    if (!descripcion || !monto || !fecha) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
    }
  
    if (isNaN(monto) || monto <= 0) {
      return res.status(400).json({ error: 'El monto debe ser un número mayor que 0.' });
    }
  
    conexion.query(
      'INSERT INTO gastos (descripcion, monto, fecha) VALUES (?, ?, ?)',
      [descripcion, monto, fecha],
      (err, resultado) => {
        if (err) return res.status(500).send(err);
        res.json({ mensaje: 'Gasto agregado correctamente', id: resultado.insertId });
      }
    );
  });
  

// ✅ Eliminar un gasto
app.delete('/gastos/:id', (req, res) => {
  const id = req.params.id;
  conexion.query('DELETE FROM gastos WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ mensaje: 'Gasto eliminado correctamente' });
  });
});

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
