const express = require('express');
const fs = require('fs');
const path = require('path');

// Crear un enrutador
const router = express.Router();

//Ruta al archivo JSON que funciona como BD
const dataPath = path.join(__dirname, '../data/contacts.json');

//RUtas

//Obtener todos los contactos - GET
router.get('/', (req, res) => {
    const contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    res.json(contacts);
});

//Agregar un nuevo contacto - POST
router.post('/', (req, res) => {
    console.log('BODY:', req.body); // 👈 DEBUG

    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            error: 'El body está vacío'
        });
    }

    const newContact = req.body;

    const contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    contacts.push(newContact);

    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));

    res.status(201).json({
        message: 'Contacto agregado correctamente',
        contact: newContact
    });
});

//Actualizar un contacto existente - PUT
router.put('/id', (req, res) => {
    const { id } = req.params;
    const updateContact = req.body;
    let contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    contacts = contacts.map(contact => { contact.id === id ? updateContact : contact});
    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));
    res.json({ message: 'Contacto actualizado', contact: updateContact})
});

//Eliminar un contacto - DELETE
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    let contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    contacts = contacts.filter(contact => contact.id !== id);
    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));
    res.json({ message: 'Contacto eliminado' });
});

module.exports = router