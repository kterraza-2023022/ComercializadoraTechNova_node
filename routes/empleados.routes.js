import { Router } from 'express'
import { connection } from '../config/db.js'

const router = Router()


router.get('/', (req, res) => {

    const sql = 'SELECT * FROM Empleados'

    connection.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(results)
    })
})

router.get('/:id', (req, res) => {

    const { id } = req.params

    const sql = 'SELECT * FROM Empleados WHERE id = ?'

    connection.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(results[0])
    })
})

router.post('/', (req, res) => {

    const {
        puesto,
        nombre,
        telefono,
        correo,
        fecha_contratacion,
        departamento,
        estado
    } = req.body

    const sql = `
        INSERT INTO Empleados
        (puesto, nombre, telefono, correo, fecha_contratacion, departamento, estado)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `

    connection.query(
        sql,
        [puesto, nombre, telefono, correo, fecha_contratacion, departamento, estado],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                mensaje: 'Empleado agregado',
                id: result.insertId
            })
        }
    )
})

router.put('/:id', (req, res) => {

    const { id } = req.params

    const {
        puesto,
        nombre,
        telefono,
        correo,
        fecha_contratacion,
        departamento,
        estado
    } = req.body

    const sql = `
        UPDATE Empleados
        SET puesto = ?, nombre = ?, telefono = ?, correo = ?,
            fecha_contratacion = ?, departamento = ?, estado = ?
        WHERE id = ?
    `

    connection.query(
        sql,
        [puesto, nombre, telefono, correo, fecha_contratacion, departamento, estado, id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                mensaje: 'Empleado actualizado'
            })
        }
    )
})

router.delete('/:id', (req, res) => {

    const { id } = req.params

    const sql = 'DELETE FROM Empleados WHERE id = ?'

    connection.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json({
            mensaje: 'Empleado eliminado'
        })
    })
})

export default router
