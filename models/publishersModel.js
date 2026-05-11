//Usamos el FS para leer los archivos
//Usamos PATH para crear la ruta al archivo
const fs = require("fs");
const path = require ("path");

//Ponemos la ruta al archivo de publishers.json
const publishersPath = path.join(__dirname, "../data/publishers.json");

// Función para obtener el listado de los editoriales
// Usamos el readFileSync para leer el archivo json
// Usamos el parse para convertir el JSON a array
const getPublishers = () => {
    const data = fs.readFileSync(publishersPath, "utf-8");
    return JSON.parse(data);
};

//Funcion para agregar/crear una nueva editorial
const addPublisher = (newPublisher) => {
    const publishers = getPublishers();
    publishers.push(newPublisher);

    fs.writeFileSync(
        publishersPath,
        JSON.stringify(publishers, null, 2)
    );
};

// Lo usamos para exportar la función a otros archivos
module.exports = {
    getPublishers,
    addPublisher
};