//Usamos el FS para leer los archivos
//Usamos PATH para crear la ruta al archivo
const fs = require("fs");
const path = require ("path");

//Ponemos la ruta al archivo de authors.json
const authorsPath = path.join(__dirname, "../data/authors.json");

// Función para obtener el listado de los autores
// Usamos el readFileSync para leer el archivo json
// Usamos el parse para convertir el JSON a array
const getAuthors = () => {
    const data = fs.readFileSync(authorsPath, "utf-8");
    return JSON.parse(data);
};

//Funcion para crear/agregar un nuevo autor
const addAuthor = (newAuthor) => {
    const authors = getAuthors();
    authors.push(newAuthor);
    fs.writeFileSync(
        authorsPath,
        JSON.stringify(authors, null, 2)
    );
};

// Lo usamos para exportar la función a otros archivos
module.exports = {
    getAuthors,
    addAuthor
};
