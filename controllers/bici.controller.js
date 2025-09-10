const { biciModel } = require("../models/bici.model");
const { estacionModel } = require("../models/estacion.model");

exports.getBici = async (req, res) => {
    try {
        const data = await biciModel.find();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.getOneBici = async (req, res) => {
    try {
        const id = req.params.id;
        const bici = await biciModel.findById(id);
        if (!bici) {
            return res.status(404).json({ error: "Bicicleta no encontrada" });
        }
        res.status(200).json(bici);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createBici = async (req, res) => {
    try {
        const body = req.body;
        const estacion = await estacionModel.findOne({nombre:body.estacion})
        body.estacion = estacion._id;
        const newBici = new biciModel(body);
        if (newBici) {
            await estacionModel.findByIdAndUpdate(estacion._id, {$inc:{bicicletasDisponibles:+1}})
        }
        const guardado = await newBici.save();
        res.status(201).json(guardado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.updateBici = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const busqueda = await biciModel.findById(id);
        if (!busqueda) {
            return res.status(404).json({ error: "Bicicleta no encontrada" });
        }
        await biciModel.updateOne({ _id: id }, { $set: data });
        const actualizado = await biciModel.findById(id);
        res.status(200).json(actualizado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deleteBici = async (req, res) => {
    try {
        const id = req.params.id;
        const borrar = await biciModel.findById(id);
        if (!borrar) {
            return res.status(404).json({ error: "Bicicleta no encontrada" });
        }
        await biciModel.deleteOne({ _id: id });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};