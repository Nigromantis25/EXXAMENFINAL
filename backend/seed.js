import { Sequelize, DataTypes } from 'sequelize';

async function main(){
  const sequelize = new Sequelize('examenfinal', 'root', '', { host: 'localhost', dialect: 'mysql', logging: false });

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

  await sequelize.sync();

  // Crear estudiante "ithan lobaton"
  const [estudiante] = await Estudiante.findOrCreate({ where: { nombre: 'ithan lobaton' }, defaults: { ci: '0000000', email: 'ithan.lobaton@example.com' } });
  // Crear materia "matematicas"
  const [materia] = await Materia.findOrCreate({ where: { nombre: 'matematicas' } });
  // Crear nota 98 (si no existe)
  const existing = await Nota.findOne({ where: { estudiante_id: estudiante.id, materia_id: materia.id } });
  if (!existing) {
    await Nota.create({ estudiante_id: estudiante.id, materia_id: materia.id, nota: 98 });
    console.log('Nota creada: ithan lobaton - matematicas - 98');
  } else {
    console.log('La nota ya existe, no se creó nada nuevo.');
  }

  await sequelize.close();
}

main().catch(err => { console.error(err); process.exit(1); });
