const mongoose = require('mongoose')

const estacionSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        minlength: 3
    },
    ubicacion: {
        latitud: { type: Number, required: true },
        longitud: { type: Number, required: true }
    },
    capacidad: {
        type: Number,
        required: true,
        min: 1
    },
    bicicletasDisponibles: {
        type: Number,
        required: true,
        min: 0
    },
    imagen: {
        type: String,
        required: true
    }
})

exports.estacionModel = mongoose.model('Estacion', estacionSchema)

/*
{
    "nombre": "Estación Central",
    "ubicacion": {
        "latitud": 4.60971,
        "longitud": -74.08175
    },
    "capacidad": 20,
    "bicicletasDisponibles": 12
}
*/