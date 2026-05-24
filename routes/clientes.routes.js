import { Router } from 'express'
import { connection } from '../config/db.js'

const router = Router()

router.get('/', (req, res) => {

    const sql = 'SELECT * FROM clientes'

    connection.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(results)
    })
})

router.get('/:id', (req, res) => {

    const { id } = req.params

    const sql = 'SELECT * FROM clientes WHERE id=?'

    connection.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(results[0])
    })
})

router.post('/', (req, res) => {

    const { nit, nombre, telefono, correo } = req.body

    const sql = `
        INSERT INTO clientes
        (nit, nombre, telefono, correo)
        VALUES (?, ?, ?, ?)
    `

    connection.query(
        sql,
        [nit, nombre, telefono, correo],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                mensaje: 'Cliente agregado'
            })
        }
    )
})

router.put('/:id', (req, res) => {

    const { id } = req.params

    const { nit, nombre, telefono, correo } = req.body

    const sql = `
        UPDATE clientes
        SET nit=?, nombre=?, telefono=?, correo=?
        WHERE id=?
    `

    connection.query(
        sql,
        [nit, nombre, telefono, correo, id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                mensaje: 'Cliente actualizado'
            })
        }
    )
})

router.delete('/:id', (req, res) => {

    const { id } = req.params

    const sql = 'DELETE FROM clientes WHERE id=?'

    connection.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json({
            mensaje: 'Cliente eliminado'
        })
    })
})

export default router