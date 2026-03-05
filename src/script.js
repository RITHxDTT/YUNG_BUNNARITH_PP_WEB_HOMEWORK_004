
let taskBox = document.querySelector("#taskBox");
let task = document.getElementById("task");
let exits = document.querySelector("#exits");
let add = document.querySelector("#add")
let inputCourse = document.querySelector("#inputCourse")
let priority = document.querySelectorAll(".priority");
let priorityOutput = document.querySelector(".priorityOutput");
let selectStatus = document.querySelectorAll(".SelectStatus");
let statusText = '';
let priorityText = '';

// data temper 
let setPriorityTemper = "";
let setStatusTemper = ""

let course = [];


priority.forEach(btn => {
    btn.onclick = function () {
        setPriorityTemper = this.innerText;
        console.log("Priority:", setPriorityTemper);
    }
})

selectStatus.forEach(btn => {
    btn.onclick = function () {
        setStatusTemper = this.innerText;
        console.log("Status:", setStatusTemper)
    }
})





task.onclick = function () {
    taskBox.style.display = "flex";
}


exits.onclick = () => {
    taskBox.style.display = "none";
}


let taskList = document.getElementById("taskList");

add.onclick = function () {
    if (inputCourse === "") {
        alert("You must input a task name!");
        return;
    }

    if (setPriorityTemper === "") {
        setPriorityTemper = "Medium";
        priorityText = 'orange';
    }
    if (setPriorityTemper == "High") {
        priorityText = "red"
    }
    if (setPriorityTemper == "Low") {
        priorityText = "green"
    }
    if (setStatusTemper === "") {
        setStatusTemper = "To Do";
        statusText = ''
    }
    // if (SetPriority.toLowerCase == "high") {

    // }


    let newTask = {
        coursename: inputCourse.value,
        priority: setPriorityTemper,
        status: setStatusTemper
    };


    course.push(newTask);


    let taskDiv = document.createElement("div");
    taskDiv.className = "flex flex-row justify-around items-center h-[80px] rounded-[15px] bg-[white] w-[70%]";

    taskDiv.innerHTML = `
        <div class="font-[700] text-[20px] text-[black] text-shadow-2xs w-[35%]">
            <p>${newTask.coursename}</p>
        </div>
        <div class="font-[700] text-[20px]  text-shadow-2xs" style="color:${priorityText}" >
            <p>${newTask.priority}</p>
        </div>
        <div class="font-[700] text-[20px] text-[black] text-shadow-2xs">
            <p>${newTask.status}</p>
        </div>
        <div class="font-[700] text-[20px] text-[orange] text-shadow-2xs flex flex-row gap-10">
            <i class="fa-solid fa-pen-to-square cursor-pointer"></i>
            <i class="fa-solid fa-trash cursor-pointer" style="color:red; font-size:25px;"></i>
        </div>
    `;


    taskList.appendChild(taskDiv);


    inputCourse.value = "";
    setPriorityTemper = "";
    setStatusTemper = "";
    taskBox.style.display = "none";



    // delete

    let deleteItem = document.querySelector(".delete");
    let deleteCondition = document.querySelectorAll('.btnDel');
    let deleteTask = taskDiv.querySelector(".fa-trash");

    let deleteTemper = '';



    deleteTask.addEventListener('click', () => {
        deleteItem.style.display = 'flex'


        deleteCondition.forEach(btn => {
            btn.onclick = function () {
                deleteTemper = this.innerText;

                if (deleteTemper == 'Yes') {
                    console.log('user input ', deleteTemper)
                    taskDiv.remove();
                    deleteItem.style.display = 'none'
                }
                else if (deleteTemper == 'No') {
                    deleteItem.style.display = 'none'
                }
            }
        })


    })


    // edit

    let edit = taskList.querySelectorAll('.fa-pen-to-square');

    edit.forEach(btn => {
        btn.onclick = () => {
            taskBox.style.display = 'flex';

            const coursename = taskDiv.querySelector('div:nth-child(1) p').textContent;
            const priority = taskDiv.querySelector('div:nth-child(2) p').textContent;
            const status = taskDiv.querySelector('div:nth-child(3) p').textContent;

            inputCourse.value = coursename;
            setPriorityTemper = priority;
            setStatusTemper = status;

            currentEditTaskDiv = taskDiv;
        }
    })




};





