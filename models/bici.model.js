const mongoose = require('mongoose')

const biciSchema = mongoose.Schema({
    serial : {
        type: String,
        require: true,
        unique: true,
        minlength: 3
    },
    estado : {
        type: String,
        enum: ["disponible", "en uso", "en mantenimiento"],
        default: "disponible"
    },
    estacion : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Estacion",
        required: true
    }
})

exports.biciModel = mongoose.model('Bici', biciSchema)

/*
{
    "serial": "BICI-001",
    "estado": "disponible",
    "estacion": "Estación Parque Simón Bolívar"
}
*/