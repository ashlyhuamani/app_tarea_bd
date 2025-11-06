//base de datos simulada 
//esta variable simula una respuesta de tpo json desde el servidor 
let tasks=[]



// funcion para renderizar (accion de crear alemenetos en mi navegador) 
// tareas existentes en mi respuesta api

const renderTasks=()=>{
    const containerTasks=document.querySelector("#tasks")
    containerTasks.innerHTML=""
    tasks.forEach((el)=>{
      const div=document.createElement("div")
      div.className="task" + (el.done?"task-done":"")
      div.innerHTML=`
      <span>${el.text}</span>
      <div>
         <button onclik="togglenDone(${el.id})">✅</button>
         <button onclik="editTask(${el.id})">✏️</button>
         <button onclik="deleteTask(${el.id})">🗑️</button>
      </div>
      `
      containerTasks.appendChild(div)
    })
}

// creando funcion para agregar una tarea
const addTask=()=>{
    const input=document.querySelector("#tasKInput")
    //validacion para eveitar espacios
    const cleanText=input.value.trim()
    //validacion para evitar tareas vacias
    if(cleanText=="") return alert("Escribe una tarea")
    //crear nuestro objeto 
    const newTask={
        id: Date.now(), //simular id de base de datos 
        text:cleanText,
        done:false
    }
    //agragar a mi base de datos (variable de tipo lista tasks)
    // tasks.push(newTask)    //usando metodos
    tasks = [...tasks,newTask]  //con ese destructura
    //limpiar input 
    input.value=""
    //renderizar 
    renderTasks()
}

//marcar tareas como completado 
const togglenDone=(id)=>{

    tasks=tasks.map(el=>
        el.id === id?{...el,done:!el.done}:el
    )
    renderTasks()
}
