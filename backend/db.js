import { createConnection } from 'mysql2';
import dotenv from 'dotenv';
dotenv.config();

const conexion = createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

conexion.connect((error) => {
  if (error) {
    console.error('Error de conexión a MySQL:', error);
    return;
  }

  console.log('Conectado correctamente a la base de datos MySQL');
});

export default conexion;
