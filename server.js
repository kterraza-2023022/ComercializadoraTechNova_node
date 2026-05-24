import express from 'express'
import cors from 'cors'
import productosRoutes from './routes/productos.routes.js'
import empleadosRoutes from './routes/empleados.routes.js'
import clientesRoutes from './routes/clientes.routes.js'
import ventaRoutes from './routes/venta.routes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use(productosRoutes)
app.use('/api/empleados', empleadosRoutes)
app.use('/api/clientes',clientesRoutes)
app.use('/api/ventas', ventaRoutes)

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000')
})