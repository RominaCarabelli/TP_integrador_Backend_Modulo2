//Importamos el modulo para crear el servidor TCP
const net = require ("net");

//Vamos a importar todos los controllers
const { showBooks, createBook } = require("./controllers/booksController");
const { showAuthors, createAuthor } = require("./controllers/authorsController");
const { showPublishers, createPublisher } = require("./controllers/publishersController");

//Creamos el servidor TCP
const server = net.createServer((socket) => {

    console.log("Se ha conectado correctamente");

    //Recibimos los datos enviador por el usuario
    socket.on("data", (data) => {
        const command = data.toString().trim();
        console.log("Comando recibido:", command);
    
        // GET BOOKS
        if (command === "GET BOOKS") {
            const books = showBooks();
            socket.write(JSON.stringify(books, null, 2));

        }

        // ADD BOOK
        else if (command.startsWith("ADD BOOK")) {
            const parts = command.split("|");
            if (parts.length !== 4) {
                socket.write("Formato invalido. Utiliza: ADD BOOK|title|authorId|publisherId");
            }
            else {
                const title = parts [1];
                const authorId = parts [2];
                const publisherId = parts [3];

                const newBook = createBook(
                    title,
                    authorId,
                    publisherId
                );

                if (!newBook) {
                     socket.write("El libro ya existe");
                } else {
                    socket.write("El libro se agrego correctamente: \n" + JSON.stringify(newBook, null, 2));
                }
            }
        }

        //GET AUTHORS
        else if (command === "GET AUTHORS") {
            const authors = showAuthors();
            socket.write(JSON.stringify(authors, null, 2));

        }

        //ADD AUTHORS
        else if (command.startsWith("ADD AUTHOR")) {
            const parts = command.split("|");

            if (parts.length !== 3) {
                socket.write("Formato invalido. Utiliza: ADD AUTHOR|name|nationality");
            } else {
            const name = parts[1];
            const nationality = parts[2];
            const newAuthor = createAuthor(name, nationality);
            
            if (!newAuthor) {
                socket.write("El autor ya existe.");
            } else {
                socket.write("El autor se agrego correctamente:\n" + 
                JSON.stringify(newAuthor, null, 2)
            );
        }
    }
}
        //GET PUBLISHERS
        else if (command === "GET PUBLISHERS") {
            const publishers = showPublishers();
            socket.write(JSON.stringify(publishers, null, 2));

        }

        //ADD PUBLISHER
        else if (command.startsWith("ADD PUBLISHER")) {
            const parts = command.split("|");

            if (parts.length !== 2) {
                socket.write("Formato invalido. Utiliza: ADD PUBLISHER|name");
            } else {
            const name = parts[1];
            const newPublisher = createPublisher(name);
            if (!newPublisher) {
                socket.write("La editorial ya existe.");
            } else {
                socket.write("La editorial se agrego correctamente:\n" + JSON.stringify(newPublisher, null, 2));

            }
        }
    }
        //Cuando es un comando invalido
        else {
            socket.write("Comando no válido.");
        }
    });

    //Cuando hay una desconexión
    socket.on("end", () => {
        console.log("Se ha perdido la conexión.");

    });
});

//Levantamos el servidor en el puerto 8080
server.listen(8080, () => {
    console.log("Servidor TCP levantado en el puerto 8080.");

});