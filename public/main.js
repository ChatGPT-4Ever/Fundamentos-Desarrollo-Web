const formulario = document.getElementById("formulario")
const  categoria = document.getElementById("categoria-id")
 
formulario.addEventListener("submit", (event) =>{
    event.preventDefault()
    
    obtenerCategoria(categoria.value)
  })
  
async function obtenerCategoria(categoria_id)  {
  const url = `http://localhost:5500/categorias/${categorias_id}`
  try {
    const respuesta = await fetch (url)
        
    if(!respuesta.ok){
       throw new Error (`Estado de respuesta: ${respuesta.status}`)

    }
    const resultado = await respuesta.json()
    console.log(resultado)
    } catch (error){
      console.log(error)
    }
    re
  }