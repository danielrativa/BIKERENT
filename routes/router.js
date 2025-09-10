const express = require('express')
const { getAlquiler, getOneAlquiler, createAlquiler, updateAlquiler, deleteAlquiler } = require('../controllers/alquiler.controller')
const { getBici, getOneBici, createBici, updateBici, deleteBici } = require('../controllers/bici.controller')
const { getEstacion, getOneEstacion, createEstacion, updateEstacion, deleteEstacion } = require('../controllers/estacion.controller')
const router = express.Router()

//------- RUTAS ALQUILER ------> 
router.get('/alquiler', getAlquiler)
router.get('/alquiler/:id', getOneAlquiler)
router.post('/createAlquiler', createAlquiler)
router.put('/updateAlquiler/:id', updateAlquiler)
router.delete('/deleteAlquiler/:id', deleteAlquiler)

//------- RUTAS BICI ------> 
router.get('/bici', getBici)
router.get('/bici/:id', getOneBici)
router.post('/createBici', createBici)
router.put('/updateBici/:id', updateBici)
router.delete('/deleteBici/:id', deleteBici)

//------- RUTAS ESTACIÓN ------> 
router.get('/estacion', getEstacion)
router.get('/estacion/:id', getOneEstacion)
router.post('/createEstacion', createEstacion)
router.put('/updateEstacion/:id', updateEstacion)
router.delete('/deleteEstacion/:id', deleteEstacion)

module.exports = router