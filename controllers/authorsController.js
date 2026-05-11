//Vamos a importar la función getAuthors desde la carpeta models
const { getAuthors, addAuthor } = require("../models/authorsModel");
const { v4: uuidv4 } = require("uuid");

//Controlador para obtener el listado de los autores
const showAuthors = () => {
    return getAuthors();

};

//Controlador para agregar autores
const createAuthor = (name, nationality) => {
    const authors = getAuthors();
    //Validamos si el autor ya existe
    const authorExists = authors.find(
        (author) => author.name.toLowerCase() === name.toLowerCase()
    );

    if (authorExists) {
        return null;
    }
    const newAuthor = {
        id: uuidv4(),
        name,
        nationality
    };
    addAuthor(newAuthor);
    return newAuthor;
};

//Exportamos la función para usarla en el servidor
module.exports = {
    showAuthors,
    createAuthor
};