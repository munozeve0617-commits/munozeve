const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Servir frontend

// 🔹 Conexión MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/trivexaDB')
.then(() => console.log("Conectado a MongoDB"))
.catch(err => console.log("Error conexión:", err));

// 🔹 Modelo
const TicketSchema = new mongoose.Schema({
    nombre: String,
    identidad: String,
    correo: String,
    ubicacion: String,
    tipoServicio: String,
    descripcion: String,
    estado: { type: String, default: "Pendiente" },
    fecha: { type: Date, default: Date.now }
});

const Ticket = mongoose.model('Ticket', TicketSchema);

// 🔹 Crear Ticket
app.post('/api/tickets', async (req, res) => {
    try {
        const ticket = new Ticket(req.body);
        const guardado = await ticket.save();
        res.json({ id: guardado._id });
    } catch (error) {
        res.status(500).json({ error: "Error al guardar" });
    }
});

// 🔹 Consultar Ticket
app.get('/api/tickets/:id', async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) return res.status(404).json({ mensaje: "No encontrado" });
        res.json(ticket);
    } catch {
        res.status(400).json({ error: "ID inválido" });
    }
});

// 🔹 Servidor
app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});