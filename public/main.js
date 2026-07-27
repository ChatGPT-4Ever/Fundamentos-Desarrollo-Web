const nombre = document.getElementById("nombre")

const from = document.getElementById("from")

from.addEventListener("submit", (event)  => {
    event.preventDefault()
    console.log(nombre.value)
 
 })

 async function getData() {
  const url = "http://127.0.0.1:8000";
  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      throw new Error(`Response status: ${response.status}`)
    }

    const resultado = await respuesta.json();
    console.log(resultado);
  } catch (error) {
    console.error(error.message);
  }
}
getData()



