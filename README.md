¿Qué es la manipulación del DOM?
Es usar JavaScript para leer, modificar, crear o eliminar elementos, textos, estilos o atributos de una página HTML en tiempo real (sin recargar la página), a través del Document Object Model (la representación en árbol del documento HTML que crea el navegador).

Métodos para capturar elementos / datos del DOM
document.querySelector("selector"): Devuelve el primer elemento que coincida con un selector CSS (.clase, #id, etiqueta).

document.querySelectorAll("selector"): Devuelve todos los elementos que coincidan con un selector CSS (NodeList).

document.getElementById("id"): Busca un elemento por su id exacto.

document.getElementsByClassName("clase") / getElementsByTagName("tag"): Devuelven colecciones vivas por clase o etiqueta.

Para leer datos o valores del elemento capturado:

elemento.textContent / elemento.innerText: Texto del elemento.

elemento.value: Valor ingresado en un <input>, <select> o <textarea>.

elemento.getAttribute("atributo") / elemento.dataset.dato: Atributos o data-*.

Cómo insertar datos en el DOM
Cambiar o agregar texto dentro de un elemento existente:
const titulo = document.querySelector("#titulo");
titulo.textContent = "Hola desde el DOM";

Insertar HTML interno:
const contenedor = document.querySelector("#contenedor");
contenedor.innerHTML = "<p>Nuevo párrafo</p>";

Crear y agregar un nuevo nodo (forma recomendada y más segura):
const lista = document.querySelector("#lista");
const item = document.createElement("li");
item.textContent = "Elemento nuevo";
lista.appendChild(item); // también existe prepend(), before(), after()
