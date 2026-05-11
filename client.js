//Vamos a importar el modulo net
const net = require("net");

//Creamos el cliente TCP
const client = net.createConnection(
    {
        port: 8080
    },
    () => {
        console.log("Se ha conectado al servidor.");

        //Vamos a enviar un comando
        client.write("ADD AUTHOR|Última Prueba|Mexíco");
    }
);

//Recibimos la respuesta del servidor
client.on("data", (data) => {
    console.log("Respuesta del servidor:");
    console.log(data.toString());
    client.end();
});

//Cerramos la conexion
client.on("end", () => {
     console.log("Se ha desconectado del servidor.");
});