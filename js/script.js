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
      div.className="task" + (el.done?" task-done":"")
      //<div class="task task-done"><>
      div.innerHTML=`
      <span>${el.text}</span>
      <div>
         <button onclick="togglenDone(${el.id})">✅</button>
         <button onclick="editTask(${el.id})">✏️</button>
         <button onclick="deleteTask(${el.id})">🗑️</button>
      </div>
      `
      containerTasks.appendChild(div)
    })
}

// creando funcion para agregar una tarea
const addTask=()=>{
    const input=document.querySelector("#tasKInput")
    //validacion para evitar espacios
    const cleanText=input.value.trim()
    //validacion para evitar tareas vacias
    if(cleanText=="")
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Something went wrong!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
    //crear nuestro objeto 
    const newTask={
        id: Date.now(), //simular id de base de datos 
        text:cleanText,
        done:false
    }
    //agregar a mi base de datos (variable de tipo lista tasks)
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
    Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Tu trabajo se guardo",
  showConfirmButton: false,
  timer: 1500
});
}

//editar una tarea
const editTask=(id)=>{
    const task=tasks.find(t=>t.id===id)
    const newText=prompt("Editar la tarea:",
    task.text)
    //validacion
    if (newText === null || newText.trim() ===
    "") return
    //|

    // recorer las tareas una vez encontrado la tarea con el iid indicado setear lo
    //nuevo texto 
    tasks=tasks.map(el=> 
        el.id === id? {...el,text:newText}:el
    )
    renderTasks()
}

// eleminar tarea 
const deleteTask=(id)=>{
   tasks=tasks.filter(t=>t.id!==id)
   renderTasks()
   const swalWithBootstrapButtons = Swal.mixin({
  customClass: {
    confirmButton: "btn btn-success",
    cancelButton: "btn btn-danger"
  },
  buttonsStyling: false
});
swalWithBootstrapButtons.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonText: "Yes, delete it!",
  cancelButtonText: "No, cancel!",
  reverseButtons: true
}).then((result) => {
  if (result.isConfirmed) {
    swalWithBootstrapButtons.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  } else if (
    /* Read more about handling dismissals below */
    result.dismiss === Swal.DismissReason.cancel
  ) {
    swalWithBootstrapButtons.fire({
      title: "Cancelled",
      text: "Your imaginary file is safe :)",
      icon: "error"
    });
  }
});
}

