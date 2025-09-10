const { alquilerModel } = require("../models/alquiler.model");
const { estacionModel } = require("../models/estacion.model");

exports.getAlquiler = async (req, res) => {
    try {
        const data = await alquilerModel.find();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.getOneAlquiler = async (req, res) => {
    try {
        const id = req.params.id;
        const alquiler = await alquilerModel.findById(id);
        if (!alquiler) {
            return res.status(404).json({ error: "Alquiler no encontrado" });
        }
        res.status(200).json(alquiler);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createAlquiler = async (req, res) => {
    try {
        const body = req.body;
        const estacion = await estacionModel.findOne({_id:body.estacionSalida})
        const newAlquiler = new alquilerModel(body);
        if (newAlquiler) {
            await estacionModel.findByIdAndUpdate(estacion._id, {$inc:{bicicletasDisponibles:-1}})
        }
        const guardado = await newAlquiler.save();
        res.status(201).json(guardado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.updateAlquiler = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const busqueda = await alquilerModel.findById(id);
        if (!busqueda) {
            return res.status(404).json({ error: "Alquiler no encontrado" });
        }
        await alquilerModel.updateOne({ _id: id }, { $set: data });
        const actualizado = await alquilerModel.findById(id);
        res.status(200).json(actualizado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deleteAlquiler = async (req, res) => {
    try {
        const id = req.params.id;
        const borrar = await alquilerModel.findById(id);
        if (!borrar) {
            return res.status(404).json({ error: "Alquiler no encontrado" });
        }
        await alquilerModel.deleteOne({ _id: id });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};