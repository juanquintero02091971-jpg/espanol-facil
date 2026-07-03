import { randomUUID } from 'crypto';
import conexion from '../db.js';

export const registrarUsuario = (req, res) => {
    console.log('BODY RECIBIDO:', req.body);

    const { nombre, email, nivel } = req.body;

    if (!nombre || !email || !nivel) {
        return res.status(400).json({
            mensaje: 'Faltan datos obligatorios.'
        });
    }

    const idUsuario = randomUUID();
    const apellido = '';
    const password = '123456';
    const idioma = nivel;

    const sql = `
        INSERT INTO membres 
        (id_user, mail, nom, prenom, password, langue_maternelle)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [idUsuario, email, nombre, apellido, password, idioma],
        (error, resultado) => {
            if (error) {
                console.error('Error al guardar en MySQL:', error);

                return res.status(500).json({
                    mensaje: 'Error al guardar la inscripción en la base de datos.'
                });
            }

            return res.status(200).json({
                mensaje: 'Inscripción guardada correctamente en la base de datos.'
            });
        }
    );
};