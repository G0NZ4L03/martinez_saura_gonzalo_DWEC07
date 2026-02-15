// Estructura HTML
// Contenedor principal
let contenedorPrincipal = document.createElement('div');
contenedorPrincipal.classList.add('div-contenedor');

//  bloque de los filtros
let divFiltros = document.createElement('div');
divFiltros.classList.add('div-filtros');

let select = document.createElement('select');
select.id = "filtroCategoria";

// Opciones del select
const categorias = ["Todas", "Carretera", "Gravel", "MTB"];

// Recorro las opciones y las voy añadiendo con un bucle
categorias.forEach(cat => {
    //Creo la opcion
    let opcion = document.createElement('option');
    //Le asgino la cat de esta vuelta al valor de la opcion
    opcion.value = cat;
    //lo escribo
    opcion.textContent = cat;
    //Cargo la opcion en el select
    select.append(opcion);
});

// Creo el contenedor de las bicis
let gridBicis = document.createElement('div');
gridBicis.classList.add('div-bicis');

// Añado el select a filtros y los demas contenedores al body
divFiltros.append(select);
contenedorPrincipal.append(divFiltros);
contenedorPrincipal.append(gridBicis);
document.body.append(contenedorPrincipal);

//Logica del servidor
// URL de la API y de las imgs
const URL = 'http://api.raulserranoweb.es/rest.php';
const URL_IMG = 'http://api.raulserranoweb.es/imagenes_art/';


// Funcion para pintar las tarjetas de cada bici
function pintarBicis(listaBicis) {
    // Limpio la lista antes de poner nada
    gridBicis.innerHTML = "";
    //Recorro la lista de los datos del servidor
    listaBicis.forEach(bici => {
        // Creo la tarjeta y la imagen
        let card = document.createElement('div');
        card.classList.add('bici-card');

        let img = document.createElement('img');

        // Para la ruta uso la base + el codigo --> .../imagenes_art/1
        img.src = URL_IMG + bici.cod; 
        
        // Textos
        let titulo = document.createElement('h3');
        titulo.textContent = bici.nom; // Uso el 'nom' segun el JSON

        let desc = document.createElement('p');
        desc.textContent = bici.des;   // Uso 'des' segun el JSON
        desc.classList.add('descripcion');

        let catLabel = document.createElement('span');
        catLabel.textContent = "Categoría: " + bici.cat;
        catLabel.classList.add('etiqueta');

        // Cargo todos las partes para formar la tarjeta
        card.append(img);
        card.append(titulo);
        card.append(desc);
        card.append(catLabel);

        // Cargo la tarjeta al grid
        gridBicis.append(card);
    });
}

// Le paso la categoria a la funcion para cargar las bicis
function cargarBicis(categoria) {
    //declaro la variable urlfinal para elegir la cat 
    let urlFinal = URL;
    if (categoria !== "Todas") {
        // Si la cat no es "todas" añado el parámetro GET, por ejemplo ...php?cat=MTB
        urlFinal = URL + '?cat=' + categoria;
    }

    // Hago el fetch a la URL real
    fetch(urlFinal)
        .then(respuesta => respuesta.json())
        .then(datos => {
            // Cuando llegan los datos, se los cargo a  la funcion pintar 
            pintarBicis(datos);
        })
}

// Pido todas las bicis
cargarBicis("Todas");

// Añado un addEventListener al selector para que este "escuchando" todo el rato por si se hace algun cambio
// de categoria y en el caso de que se cambie, haga de nuevo el llamamiento de datos al servidor filtrando por la 
//categoria seleccionada
select.addEventListener('change', function() {
    let categoriaSeleccionada = select.value;
    cargarBicis(categoriaSeleccionada);
});



