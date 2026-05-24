import { Router } from 'express'
import { connection } from '../config/db.js'

const router = Router()

router.get('/productos', (req, res) => {

    const sql = 'SELECT * FROM productos'

    connection.query(sql, (error, results) => {

        if(error){
            console.log(error)
            return res.status(500).json({
                mensaje: 'Error al obtener productos'
            })
        }

        res.json(results)

    })

})

router.get('/productos/:id', (req, res) => {

    const { id } = req.params

    const sql = 'SELECT * FROM productos WHERE id_producto = ?'

    connection.query(sql, [id], (error, results) => {

        if(error){
            console.log(error)
            return res.status(500).json({
                mensaje: 'Error al obtener producto'
            })
        }

        res.json(results)

    })

})

router.post('/productos', (req, res) => {

    const {
        nombre,
        descripcion,
        precio,
        stock,
        categoria
    } = req.body

    const sql = `
        INSERT INTO productos
        (nombre, descripcion, precio, stock, categoria)
        VALUES (?, ?, ?, ?, ?)
    `

    connection.query(
        sql,
        [nombre, descripcion, precio, stock, categoria],
        (error, results) => {

            if(error){
                console.log(error)
                return res.status(500).json({
                    mensaje: 'Error al agregar producto'
                })
            }

            res.json({
                mensaje: 'Producto agregado correctamente'
            })

        }
    )

})

router.put('/productos/:id', (req, res) => {

    const { id } = req.params

    const {
        nombre,
        descripcion,
        precio,
        stock,
        categoria
    } = req.body

    const sql = `
        UPDATE productos
        SET
        nombre = ?,
        descripcion = ?,
        precio = ?,
        stock = ?,
        categoria = ?
        WHERE id_producto = ?
    `

    connection.query(
        sql,
        [nombre, descripcion, precio, stock, categoria, id],
        (error, results) => {

            if(error){
                console.log(error)
                return res.status(500).json({
                    mensaje: 'Error al actualizar producto'
                })
            }

            res.json({
                mensaje: 'Producto actualizado correctamente'
            })

        }
    )

})

router.delete('/productos/:id', (req, res) => {

    const { id } = req.params

    const sql = 'DELETE FROM productos WHERE id_producto = ?'

    connection.query(sql, [id], (error, results) => {

        if(error){
            console.log(error)
            return res.status(500).json({
                mensaje: 'Error al eliminar producto'
            })
        }

        res.json({
            mensaje: 'Producto eliminado correctamente'
        })

    })

})

export default router