
// 1 Defino la ruta de la API
const URL = 'https://jsonplaceholder.typicode.com/users';

let usuarios = [];

// 2 Hago el fetch
fetch(URL)
    // 3 convierto lo que trae a json
    .then(respuesta => respuesta.json())
    // y llamo a la funcion para cargar los datos obtenidos en la tabla
    .then(datos => {
        usuarios = datos;
        pintarTabla(usuarios);
    });



// La funcion recibe el array
function pintarTabla(listaDeUsuarios) {

    //Limpio el cuerpo para cuando vuelva a hacer la busqueda por nombre, no se acumulen los datos enla tabla
    cuerpo.innerHTML = "";

    // Metemos la funcion en un bucle para crear la fila por cada usuario
    listaDeUsuarios.forEach(usuario => {

        //Creo la fila
        let fila = document.createElement('tr');

        //Creo la celda nombre y le asgino el valor de la ruta del nombre del json
        let tdNombre = document.createElement('td');
        tdNombre.textContent = usuario.name;

        //Creo la celda calle y le asgino el valor de la ruta de la direccion/calle del json
        let tdCalle = document.createElement('td');
        tdCalle.textContent = usuario.address.street;

        //Creo la celda ciudad y le asgino el valor de la ruta de la direccion/ciudad del json
        let tdCiudad = document.createElement('td');
        tdCiudad.textContent = usuario.address.city;

        // Meto las celdas en la fila
        fila.append(tdNombre);
        fila.append(tdCalle);
        fila.append(tdCiudad);
        // Y la fila en el cuerpo
        cuerpo.append(fila);
    });
}


//Div principal
let contenedor = document.createElement('div');
contenedor.classList.add('div-contenedor');

// Div de busqueda
let busqueda = document.createElement('div');
busqueda.classList.add('div-busqueda');


//Estrutura de la tabla
let tabla = document.createElement("table");
tabla.classList.add('tabla');

let cabecera = document.createElement("thead");
cabecera.classList.add('cabecera');

let titulos = document.createElement("tr");

let fila1 = document.createElement("th");
fila1.textContent = "Nombre";

let fila2 = document.createElement("th");
fila2.textContent = "Calle";

let fila3 = document.createElement("th");
fila3.textContent = "Ciudad";

let cuerpo = document.createElement("tbody")
cuerpo.classList.add("cuerpo-tabla");

// Input del textbox
let barra = document.createElement('input');
barra.classList.add('div-barra');

// Boton busqueda
let btn = document.createElement('button');
btn.classList.add('div-btn');
btn.textContent = "Buscar";

// Funcion click en el boton
btn.onclick = function () {
    //Recojo el texto escrito en el textbox y lo paso a minuscula
    let txtbusqueda = barra.value.toLowerCase();
    //Creo una lista de usuarios filtrando por los nombres en minuscula
    let usuariosFiltrados = usuarios.filter(usuario => {
        let nombreMinuscula = usuario.name.toLowerCase();
        //Devuelvo los nombres que incluyan lo que haya escrito en el input
        return nombreMinuscula.includes(txtbusqueda);
    })
    //Despues de todo pinto la tabla con los nombres de usuario ya filtrados
    pintarTabla(usuariosFiltrados);
};


busqueda.append(barra);
busqueda.append(btn);
contenedor.append(busqueda);

titulos.append(fila1);
titulos.append(fila2);
titulos.append(fila3);
cabecera.append(titulos);
tabla.append(cabecera);
tabla.append(cuerpo);
contenedor.append(tabla);

document.body.append(contenedor);