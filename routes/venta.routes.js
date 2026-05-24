import { Router } from 'express'
import { connection } from '../config/db.js'

const router = Router()

function calcularTotal(id_producto, callback) {

    const sql = `
        SELECT precio
        FROM productos
        WHERE id_producto = ?
    `

    connection.query(sql, [id_producto], (err, results) => {

        if (err) {
            return callback(err)
        }

        if (!results.length) {
            return callback(new Error('Producto no encontrado'))
        }

        callback(null, Number(results[0].precio))
    })
}

function enviarError(res, err) {
    console.log(err)
    res.status(500).json({
        mensaje: err.sqlMessage || err.message || 'Error en el servidor'
    })
}

const sqlVentasConNombres = `
    SELECT
        v.id_venta,
        v.fecha_venta,
        v.total,
        v.metodo_pago,
        v.id_cliente,
        v.id_empleado,
        v.id_producto,
        c.nombre AS nombre_cliente,
        e.nombre AS nombre_empleado,
        p.nombre AS nombre_producto
    FROM ventas v
    LEFT JOIN clientes c ON v.id_cliente = c.id
    LEFT JOIN Empleados e ON v.id_empleado = e.id
    LEFT JOIN productos p ON v.id_producto = p.id_producto
`


router.get('/', (req, res) => {

    const sql = sqlVentasConNombres

    connection.query(sql, (err, results) => {

        if (err) {
            return enviarError(res, err)
        }

        res.json(results)
    })
})

router.get('/:id', (req, res) => {

    const { id } = req.params

    const sql = `${sqlVentasConNombres} WHERE v.id_venta = ?`

    connection.query(sql, [id], (err, results) => {

        if (err) {
            return enviarError(res, err)
        }

        res.json(results[0])
    })
})

router.post('/', (req, res) => {

    const {
        fecha_venta,
        metodo_pago,
        id_cliente,
        id_empleado,
        id_producto
    } = req.body

    calcularTotal(id_producto, (err, total) => {

        if (err) {
            const status = err.sqlMessage ? 500 : 400
            return res.status(status).json({
                mensaje: err.sqlMessage || err.message
            })
        }

        const sql = `
            INSERT INTO ventas
            (fecha_venta, total, metodo_pago, id_cliente, id_empleado, id_producto)
            VALUES (?, ?, ?, ?, ?, ?)
        `

        connection.query(
            sql,
            [
                fecha_venta,
                total,
                metodo_pago,
                Number(id_cliente),
                Number(id_empleado),
                Number(id_producto)
            ],
            (err, result) => {

                if (err) {
                    return enviarError(res, err)
                }

                res.json({
                    mensaje: 'Venta agregada',
                    id_venta: result.insertId,
                    total
                })
            }
        )
    })
})

router.put('/:id', (req, res) => {

    const { id } = req.params

    const {
        fecha_venta,
        metodo_pago,
        id_cliente,
        id_empleado,
        id_producto
    } = req.body

    calcularTotal(id_producto, (err, total) => {

        if (err) {
            return res.status(400).json({ mensaje: err.message })
        }

        const sql = `
            UPDATE ventas
            SET fecha_venta = ?, total = ?, metodo_pago = ?,
                id_cliente = ?, id_empleado = ?, id_producto = ?
            WHERE id_venta = ?
        `

        connection.query(
            sql,
            [
                fecha_venta,
                total,
                metodo_pago,
                Number(id_cliente),
                Number(id_empleado),
                Number(id_producto),
                id
            ],
            (err, result) => {

                if (err) {
                    return enviarError(res, err)
                }

                res.json({
                    mensaje: 'Venta actualizada',
                    total
                })
            }
        )
    })
})

router.delete('/:id', (req, res) => {

    const { id } = req.params

    const sql = 'DELETE FROM ventas WHERE id_venta = ?'

    connection.query(sql, [id], (err, result) => {

        if (err) {
            return enviarError(res, err)
        }

        res.json({
            mensaje: 'Venta eliminada'
        })
    })
})

export default router
