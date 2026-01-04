//Importamos las dependencias
const express = require('express');
const path = require('path');
const cors = require('cors');


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); //Para la lectura de datos en formato JSON
const contactsRoutes = require('./routes/contacts');

//Middlewares

app.use(cors()); //Para que el front se pueda comunicar con el servidor


//Para servir archivos estaticos del front end
app.use(express.static(path.join(__dirname, '../public')));

//Rutas API
app.use('/api/contacts', contactsRoutes);

//Ruta para manejar cualquier otra solicitud
app.use((req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'))
});


//Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    
});