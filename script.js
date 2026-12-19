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