const mongoose = require('mongoose')

const alquilerSchema = mongoose.Schema({
    usuario : {
        type: String,
        require: true,
        minlength: 5
    },
    bicicleta : {
        type: Number,
        require: true,
        min:1
    },
    estacionSalida : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Estacion",
        require: true,
    },
    fechaInicio : {
        type: Date,
        require: true,
        default: Date.now
    },
    fechaFin : {
        type: Date,
        require: false,
    },
    activo : {
        type: Boolean,
        require: false,
        default: true
    }
})

exports.alquilerModel = mongoose.model('Alquiler', alquilerSchema)

/*
{
    "usuario": "danielrativa",
    "bicicleta": 1,
    "estacionSalida": "64f5c84d1a2b3c4567d8e901",
    "fechaInicio": "2025-09-07",
    "activo": ""
}
*/