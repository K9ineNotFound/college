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
let task = document.querySelector(".task");
let taskList = document.querySelector(".tasks-list");


function add(){
let taskAsk = document.getElementById("task-asker").value;
    let newTask = task.cloneNode(true);
    let taskMessage = newTask.querySelector(".task-message");
    taskMessage.textContent = taskAsk;
    taskList.append(newTask);
    let taskProg = newTask.querySelector(".task-prog");
    taskProg.style.width = 50+"%";
    taskProg.style.background = "orange";
}

const tasks = [{text:"Complete Dashboard", completion:"100%"}, {text:"Start subjects", completion: "0%"}]
