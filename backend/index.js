const express = require('express')
const Producto = require('./Modelos/Producto')

const app = express()

app.use(express.json())

app.get('/productos', async (req, resp) => {
    try {

        const productos = await Producto.findAll()
        resp.status(200).json(productos)

    } catch (error) {
        resp.status(500).json(error)
    }
})

app.post('/productos', async (req, resp) => {
    try {

        const producto = await Producto.create(req.body)
        resp.status(200).json(producto)

    } catch (error) {
        resp.status(500).json(error)
    }
})

app.delete('/items/:id', async (req, resp) => {
    try {

        const deleted = await Producto.destroy({
            where: { id: req.params.id }
        })

        if (deleted) {
            resp.status(200).json({ mensaje: 'Producto eliminado' })
        }
        else {
            resp.status(400).json({ mensaje: 'Producto no se elimino' })
        }

    } catch (error) {
        resp.status(500).json(error)
    }
})

app.listen(5000, () => {
    console.log('Aplicacion ejecutando')
})