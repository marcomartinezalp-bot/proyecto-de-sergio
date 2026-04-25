const Usuario = require("../models/USuarios");

exports.crearUsuario = async (req, res) => {
    const nuevo = new Usuario(req.body);
    await nuevo.save();
    res.json(nuevo);

};

exports.obtenerUsuarios = async (req, res)=> {
    const usuarios = await Usuario.find();
    res.json(usuarios);

};