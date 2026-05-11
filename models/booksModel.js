//Usamos el FS para leer los archivos
//Usamos PATH para crear la ruta al archivo
const fs = require("fs");
const path = require ("path");

//Ponemos la ruta al archivo de books.json
const booksPath = path.join(__dirname, "../data/books.json");

// Función para obtener el listado de los libros
// Usamos el readFileSync para leer el archivo json
// Usamos el parse para convertir el JSON a array
const getBooks = () => {
    const data = fs.readFileSync(booksPath, "utf-8");
    return JSON.parse(data);
};

//Función para crear/guardar un nuevo libro
const addBook = (newBook) => {
    const books = getBooks();
    books.push(newBook);

    fs.writeFileSync(
        booksPath,
        JSON.stringify(books, null, 2)
    );
};

// Lo usamos para exportar la función a otros archivos
module.exports = {
    getBooks,
    addBook
};
