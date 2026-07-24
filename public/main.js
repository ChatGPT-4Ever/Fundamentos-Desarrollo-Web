const nombre = document.getElementById("nombre")

const from = document.getElementById("from")

from.addEventListener("submit", (event)  => {
    event.preventDefault()
    console.log(nombre.value)
 
 })