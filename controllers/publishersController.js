//Vamos a importar la función getPublisher desde la carpeta models
const { getPublishers, addPublisher } = require("../models/publishersModel");
const { v4: uuidv4 } = require("uuid");

//Controlador para obtener el listado de las editoriales
const showPublishers = () => {
    return getPublishers();

};

//Controlador para agregar/crear una nueva editorial
const createPublisher = (name) => {
    const publishers = getPublishers();
    //Validamos si la editorial existe
    const publisherExists = publishers.find(
        (publisher) => 
            publisher.name.toLowerCase() === name.toLowerCase()
    );

    if (publisherExists) {
        return null;
    }
    const newPublisher = {
        id: uuidv4(),
        name
    };

    addPublisher(newPublisher);
    return newPublisher;
};

//Exportamos la función para usarla en el servidor
module.exports = {
    showPublishers,
    createPublisher
};