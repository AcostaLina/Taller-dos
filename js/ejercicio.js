
var api = "https://dragonball-api.com/api/characters";

var esLista = document.getElementById("contenedor");
var esDetalle = document.getElementById("detalle");


if (esLista) {
  var mensaje = document.getElementById("mensaje");

  var peticion = new XMLHttpRequest();
  peticion.open("GET", api, true);
  
  peticion.onload = function() {
    if (peticion.status == 200) {
      var respuesta = JSON.parse(peticion.responseText);
      var datos = respuesta.items || respuesta;
      mostrarPersonajes(datos);
    } else {
      mensaje.textContent = "Error al cargar los personajes.";
    }
  };
  
  peticion.onerror = function() {
    mensaje.textContent = "Error de conexión con la API.";
  };
  
  peticion.send();

  function mostrarPersonajes(personajes) {
    mensaje.textContent = ""; 
    esLista.innerHTML = ""; 

    for (var i = 0; i < personajes.length; i++) {
      var p = personajes[i];

      var div = document.createElement("div");
      div.className = "tarjeta";

      var img = document.createElement("img");
      img.src = p.image;
      img.alt = p.name;

      var nombre = document.createElement("h3");
      nombre.textContent = p.name;

      var raza = document.createElement("p");
      raza.innerHTML = "<strong>Race:</strong> " + (p.race || "Unknown");

      var genero = document.createElement("p");
      genero.innerHTML = "<strong>Gender:</strong> " + (p.gender || "Unknown");

      var ki = document.createElement("p");
      ki.innerHTML = "<strong>Ki:</strong> " + (p.ki || "Unknown");

      var maxKi = document.createElement("p");
      maxKi.innerHTML = "<strong>Max Ki:</strong> " + (p.maxKi || "Unknown");

      var afiliacion = document.createElement("p");
      afiliacion.innerHTML = "<strong>Affiliation:</strong> " + (p.affiliation || "Unknown");

      var enlace = document.createElement("a");
      enlace.textContent = "Ver detalle";
      enlace.href = "personajes.html?id=" + p.id;

      div.appendChild(img);
      div.appendChild(nombre);
      div.appendChild(raza);
      div.appendChild(genero);
      div.appendChild(ki);
      div.appendChild(maxKi);
      div.appendChild(afiliacion);
      div.appendChild(enlace);

      esLista.appendChild(div);
    }
  }
}


if (esDetalle) {
  var mensajeDetalle = document.getElementById("mensajeDetalle");

  var parametros = window.location.search;
  var partes = parametros.split("=");
  var id = partes[1];

  if (id) {
    var peticion2 = new XMLHttpRequest();
    peticion2.open("GET", api + "/" + id, true);
    
    peticion2.onload = function() {
      if (peticion2.status == 200) {
        var personaje = JSON.parse(peticion2.responseText);
        mostrarDetalle(personaje);
      } else {
        mensajeDetalle.textContent = "Error al cargar el detalle.";
      }
    };
    
    peticion2.onerror = function() {
      mensajeDetalle.textContent = "Error de conexión con la API.";
    };
    
    peticion2.send();
  } else {
    mensajeDetalle.textContent = "No se especificó ningún personaje.";
  }

  function mostrarDetalle(p) {
    mensajeDetalle.textContent = "";
    esDetalle.innerHTML = "";

    var div = document.createElement("div");
    div.className = "tarjeta-detalle";

    var img = document.createElement("img");
    img.src = p.image;
    img.alt = p.name;

    var nombre = document.createElement("h2");
    nombre.textContent = p.name;

    var raza = document.createElement("p");
    raza.innerHTML = "<strong>Race:</strong> " + (p.race || "Unknown");

    var genero = document.createElement("p");
    genero.innerHTML = "<strong>Gender:</strong> " + (p.gender || "Unknown");

    var especie = document.createElement("p");
    especie.innerHTML = "<strong>Species:</strong> " + (p.species || "Unknown");

    var ki = document.createElement("p");
    ki.innerHTML = "<strong>Ki:</strong> " + (p.ki || "Unknown");

    var maxKi = document.createElement("p");
    maxKi.innerHTML = "<strong>Max Ki:</strong> " + (p.maxKi || "Unknown");

    var afiliacion = document.createElement("p");
    afiliacion.innerHTML = "<strong>Affiliation:</strong> " + (p.affiliation || "Unknown");

    var descripcion = document.createElement("p");
    if (p.description) {
      descripcion.innerHTML = "<strong>Description:</strong> " + p.description;
    }

    div.appendChild(img);
    div.appendChild(nombre);
    div.appendChild(raza);
    div.appendChild(genero);
    div.appendChild(especie);
    div.appendChild(ki);
    div.appendChild(maxKi);
    div.appendChild(afiliacion);
    if (p.description) {
      div.appendChild(descripcion);
    }

    esDetalle.appendChild(div);
  }
}