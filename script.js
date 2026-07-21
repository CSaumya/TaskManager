const body = document.querySelector('body')

const themeToggle = document.querySelector('#theme')
const addBtn = document.querySelector('#addTask-btn')
const closeBtn = document.querySelector('#close')
const creatBtn = document.querySelector('#create')

const formModal = document.querySelector('.form')
const taskForm = document.querySelector('form')
const taskStatus = document.querySelector('#taskStatus')

const overlay = document.querySelector('.overlay')
const darkMoon = document.querySelector('.dark')
const lightSun = document.querySelector('.light')

const tasks = document.querySelector('.tasks')
const completedTasks = document.querySelector('.completed-tasks');

let updateIndex = null

const tasksArr = JSON.parse(localStorage.getItem('tasks')) || []

let ui = () => {

    tasks.innerHTML = "";
    completedTasks.innerHTML = "";

    tasksArr.forEach((elem, index) => {

        const taskCard = `
        <div class="task-card">

            <div class="task-top">
                <div class="task-txt">
                    <h1>${elem.taskName}</h1>
                </div>
                <div class="tag">
                    <p>${elem.status}</p>
                </div>
            </div>

            <p id="desc">${elem.description}</p>

            <div class="task-btns">
                <div class="card-btn" onclick="updateTask('${elem.taskName}')">Edit</div>

                <div class="card-btn" onclick="completeTask(${index})">
                    ${elem.completed ? "✅ Completed" : "Complete"}
                </div>

                <div class="card-btn" onclick="dltTask(${index})">Delete</div>
            </div>

        </div>`;

        if (elem.completed) {
            completedTasks.innerHTML += taskCard;
        } else {
            tasks.innerHTML += taskCard;
        }
    });
}

ui()

themeToggle.addEventListener('click', () => {

    body.classList.toggle('dark-theme');

    if (body.classList.contains('dark-theme')) {
        darkMoon.style.display = 'block';
        lightSun.style.display = 'none';
    } else {
        darkMoon.style.display = 'none';
        lightSun.style.display = 'block';
    }

});

addBtn.addEventListener('click', () => {
    formModal.style.display = 'flex'
})

closeBtn.addEventListener('click', (event) =>{
    event.preventDefault()
    formModal.style.display = 'none'
})

taskForm.addEventListener('submit', (event) => {

   event.preventDefault()

   const inputs = taskForm.querySelectorAll("input");

    let taskName = inputs[0].value;
    let description = inputs[1].value;

   if (
    taskName.trim() === "" ||
    description.trim() === ""
    ) {
        alert("Please fill all the required fields carefully!");
        return;
    }

    let obj = {
    taskName,
    description,
    status: taskStatus.value,
    completed: updateIndex !== null
        ? tasksArr[updateIndex].completed
        : false
    }

    if(updateIndex !== null){
        tasksArr[updateIndex] = obj
        updateIndex = null
        localStorage.setItem('tasks', JSON.stringify(tasksArr))
    }

    else{
        tasksArr.push(obj)
        localStorage.setItem('tasks', JSON.stringify(tasksArr))
    }

    ui()

    taskForm.reset()

    formModal.style.display = 'none'

})

const updateTask = (name) => {

    formModal.style.display = 'flex';

    let task = tasksArr.find((elem) => elem.taskName === name);

    updateIndex = tasksArr.findIndex(
        (elem) => elem.taskName === name
    );

    const inputs = taskForm.querySelectorAll("input");

    inputs[0].value = task.taskName;
    inputs[1].value = task.description;
    taskStatus.value = task.status;
}

const dltTask = (index) => {

    tasksArr.splice(index, 1)

    localStorage.setItem('tasks', JSON.stringify(tasksArr))
    ui()

}

const completeTask = (index) => {

    tasksArr[index].completed = true;

    localStorage.setItem(
        'tasks',
        JSON.stringify(tasksArr)
    );

    ui();
}