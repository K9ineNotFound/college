let attendanceProgress = document.querySelector(".progress-bar")
let percentMessage = document.querySelector(".percentage-m");
let width = 50;

if (width >= 80){
attendanceProgress.style.background ="green";
} else if (width <= 50){
    attendanceProgress.style.background = "orange";
}
attendanceProgress.style.width = width + "%";
percentMessage.textContent = `${width}% Attendance`
console.log(attendanceProgress);

let paragraph = document.querySelector(".tasks-paragraph")


// function add(){
//     let newTask = task.cloneNode(true);
//     let taskMessage = newTask.querySelector(".task-message");
//     taskMessage.textContent = taskAsk;
//     taskList.append(newTask);
//     let taskProg = newTask.querySelector(".task-prog");
//     taskProg.style.width = 50+"%";
//     taskProg.style.background = "orange";
// }



  // my code------------------
// const tasks = [{text:"Complete Dashboard", done:false}]
// let taskList = document.querySelector(".tasks-list");
// let template = document.querySelector(".task-template");
// let task = document.querySelector(".task");

// function render(){
//     task.innerHTML = '';
//     tasks.forEach(task => {
//         let item = template.content.cloneNode(true);
//         const percent = task.done ? "100%": "0%";
//         item.querySelector(".task-message").textContent = task.text;
//         item.querySelector(".task-prog").style.width = percent;
//         item.querySelector(".percent").textContent = percent;

//         taskList.appendChild(item);    
//     })
// }


// function add(){
//     let taskAsk = document.getElementById("task-asker").value;
//     tasks.push({text:taskAsk, done:false})
//     render();
// }
// render();

// claude code -----
let tasks = [{text: "Complete Dashboard", done: true}]
const list = document.querySelector("#tasks-list");
const template = document.querySelector(".task-template");
const submitBtn = document.querySelector(".add");

let indiTask = document.getElementsByClassName("task")

function render(){
    list.innerHTML = '';
    tasks.forEach(task=>{
        const item = template.content.cloneNode(true);
        const percent = task.done? "100%" : "0%";
        item.querySelector(".task-message").textContent = task.text;
        item.querySelector(".task-prog").style.width = percent;
        item.querySelector(".percent").textContent = percent;
        console.log(task);
        list.appendChild(item);
    })
}

render();

submitBtn.addEventListener("click", function add(event){
    event.preventDefault();
    const taskAsk = document.querySelector("#task-asker").value.trim();
    if(taskAsk === ''){
        return;
    }
    tasks.push({text: taskAsk, done:false})
    taskAsk.value = "";
    render();
})
// function add(){

// }