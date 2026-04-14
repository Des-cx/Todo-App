const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add');
const taskList = document.getElementById('task-output');
const taskFilter = document.getElementById('filter');
const totalTasks = document.getElementById('total-count');
const completedTasks = document.getElementById('completed-count');
const removecompletedButton = document.getElementById('completed');
const statusMessage = document.getElementById('status-message');

let tasks = [];
function init(){
    renderTask();
}

// Add Task logic
addTaskButton.addEventListener('click',()=>{
        if(taskInput.value === ''){
            alert('please input a task');
        } else{
           tasks.push({text:taskInput.value, completed: false});
           renderTask();
        }
        taskInput.value = '';
    });
            removecompletedButton.addEventListener('click',()=>{
            tasks = tasks.filter(task => !task.completed);
            renderTask();
        });
   
// Render Task logic
function renderTask() {
    taskList.innerHTML = '';

    // Update counts
    totalTasks.textContent = `Total Tasks: ${tasks.length}`;
    completedTasks.textContent = `Completed: ${tasks.filter(task => task.completed).length}`;

    if (tasks.length === 0) {
        statusMessage.textContent = 'No Tasks Available Yet!';
        statusMessage.style.display = 'block';
    } else {
        statusMessage.style.display = 'none';
    }

    // Render tasks
    tasks.forEach((task, index) => {
        const taskItem = document.createElement('li');
        taskItem.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} class="check-box">
            <span>${task.text}</span>
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
        `;

        // Checkbox handler
        const checkBox = taskItem.querySelector('.check-box');
        checkBox.addEventListener('change', () => {
            tasks[index].completed = checkBox.checked;
            renderTask();  
        });

        // Delete handler
        const deleteBtn = taskItem.querySelector('.delete');
        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1);
            renderTask();  
        });

        if (task.completed) {
            taskItem.classList.add('completed');
        }
        taskFilter.addEventListener('change',()=>{
            if (taskFilter.value === 'completed' && !task.completed){
            taskItem.style.display = 'none';
        } else if (taskFilter.value === 'uncompleted' && task.completed){
            taskItem.style.display = 'none';
        } else {
            taskItem.style.display = 'flex';
        }
        });
        taskList.appendChild(taskItem); 
    });
}
function addTask(){

}
init();