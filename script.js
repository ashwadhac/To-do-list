const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

loadTasks();

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        addTask();
    }
});

function addTask(){

    const task = taskInput.value.trim();

    if(task===""){
        alert("Please enter a task.");
        return;
    }

    createTask(task);

    saveTask(task);

    taskInput.value="";
}

function createTask(text){

    const li=document.createElement("li");

    const span=document.createElement("span");
    span.innerText=text;

    span.onclick=function(){
        span.classList.toggle("completed");
    }

    const del=document.createElement("button");
    del.innerText="Delete";
    del.className="delete";

    del.onclick=function(){
        li.remove();
        deleteTask(text);
    }

    li.appendChild(span);
    li.appendChild(del);

    taskList.appendChild(li);
}

function saveTask(task){

    let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadTasks(){

    let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task=>{
        createTask(task);
    });
}

function deleteTask(task){

    let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

    tasks=tasks.filter(t=>t!==task);

    localStorage.setItem("tasks",JSON.stringify(tasks));
}