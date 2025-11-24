import express from 'express';
import cors from 'cors';
import { Sequelize, DataTypes } from 'sequelize';

const app = express();
app.use(cors());
app.use(express.json());

// Configuración de la base de datos (ajusta usuario/contraseña según tu entorno)
const sequelize = new Sequelize('examenfinal', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

// Modelos
const Estudiante = sequelize.define('estudiante', {
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  ci: { type: DataTypes.STRING(20), allowNull: false },
  email: { type: DataTypes.STRING(100), allowNull: false }
}, { timestamps: false });

const Materia = sequelize.define('materia', {
  nombre: { type: DataTypes.STRING(100), allowNull: false }
}, { timestamps: false });

const Nota = sequelize.define('nota', {
  nota: { type: DataTypes.DECIMAL(4,2), allowNull: false }
}, { timestamps: false });

Estudiante.hasMany(Nota, { foreignKey: 'estudiante_id' });
Nota.belongsTo(Estudiante, { foreignKey: 'estudiante_id' });
Materia.hasMany(Nota, { foreignKey: 'materia_id' });
Nota.belongsTo(Materia, { foreignKey: 'materia_id' });

// Endpoints obligatorios
app.get('/estudiantes', async (req, res) => {
  const estudiantes = await Estudiante.findAll();
  res.json(estudiantes);
});

app.get('/materias', async (req, res) => {
  const materias = await Materia.findAll();
  res.json(materias);
});

app.post('/notas', async (req, res) => {
  try {
    const { estudiante_id, materia_id, nota } = req.body;
    // Validaciones obligatorias
    if (nota === undefined || nota === null || String(nota).trim() === '') {
      return res.status(400).json({ error: 'La nota no puede estar vacía.' });
    }

    const notaNum = parseFloat(nota);
    if (!isFinite(notaNum) || notaNum < 0 || notaNum > 100) {
      return res.status(400).json({ error: 'La nota debe estar entre 0 y 100.' });
    }

    if (!estudiante_id) return res.status(400).json({ error: 'Estudiante_id es obligatorio.' });
    if (!materia_id) return res.status(400).json({ error: 'Materia_id es obligatorio.' });

    // Verificar existencia de estudiante y materia
    const estudiante = await Estudiante.findByPk(estudiante_id);
    if (!estudiante) return res.status(404).json({ error: 'El estudiante no existe.' });
    const materia = await Materia.findByPk(materia_id);
    if (!materia) return res.status(404).json({ error: 'La materia no existe.' });

    const nuevaNota = await Nota.create({ estudiante_id, materia_id, nota: notaNum });
    res.json(nuevaNota);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/notas/estudiante/:id', async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id);
    if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado.' });
    const notas = await Nota.findAll({
      where: { estudiante_id: req.params.id },
      include: [{ model: Materia }]
    });
    // Calcular promedio
    const promedio = notas.length ? (notas.reduce((s, n) => s + parseFloat(n.nota), 0) / notas.length).toFixed(2) : null;
    res.json({ estudiante, notas, promedio });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sincronizar modelos y arrancar servidor
sequelize.sync().then(() => {
  app.listen(3001, () => {
    console.log('API escuchando en http://localhost:3001');
  });
});
