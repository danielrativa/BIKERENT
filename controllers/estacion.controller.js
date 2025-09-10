const { estacionModel } = require("../models/estacion.model");

exports.getEstacion = async (req, res) => {
    try {
        const data = await estacionModel.find();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.getOneEstacion = async (req, res) => {
    try {
        const id = req.params.id;
        const estacion = await estacionModel.findById(id);
        if (!estacion) {
            return res.status(404).json({ error: "Estación no encontrada" });
        }
        res.status(200).json(estacion);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createEstacion = async (req, res) => {
    try {
        const body = req.body;
        const newEstacion = new estacionModel(body);
        const guardado = await newEstacion.save();
        res.status(201).json(guardado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.updateEstacion = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const busqueda = await estacionModel.findById(id);
        if (!busqueda) {
            return res.status(404).json({ error: "Estación no encontrada" });
        }
        await estacionModel.updateOne({ _id: id }, { $set: data });
        const actualizado = await estacionModel.findById(id);
        res.status(200).json(actualizado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deleteEstacion = async (req, res) => {
    try {
        const id = req.params.id;
        const borrar = await estacionModel.findById(id);
        if (!borrar) {
            return res.status(404).json({ error: "Estación no encontrada" });
        }
        await estacionModel.deleteOne({ _id: id });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};