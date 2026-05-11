//Vamos a importar la función getBooks y addBook desde la carpeta models
const { getBooks, addBook } = require("../models/booksModel");
const { v4: uuidv4 } = require("uuid");

//Controlador para obtener el listado de los libros
const showBooks = () => {
    return getBooks();

};
//Controlador para agregar un nuevo libro
const createBook = (title, authorId, publisherId) => {
    const books = getBooks();

    //Validamos si el libro ya existe.
    const bookExists = books.find(
        (book) => book.title.toLowerCase() === title.toLowerCase()
    );
    if (bookExists) {
        return null;
    }
    const newBook = {
        id: uuidv4(),
        title,
        authorId,
        publisherId
    };

    addBook(newBook);
    return newBook;
};

//Exportamos las funciones para usarlas en el servidor
module.exports = {
    showBooks,
    createBook
};