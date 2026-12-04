const taskform = document.getElementById('task-form');
const taskinput = document.getElementById('task-input');
const tasklist = document.getElementById('task-list');
const alltasks = document.getElementById('all-tasks');
const completedtasks = document.getElementById('completed-tasks');
const pendingtasks = document.getElementById('pending-tasks');

taskform.addEventListener('submit', function(e) {
    e.preventDefault();

    const taskText = taskinput.value.trim();

    if (taskText == '') {
        return;
    }

    const li = document.createElement('li');
    li.textContent = taskText;


    


const deletebtn = document.createElement('button');
deletebtn.textContent = 'Delete';

deletebtn.addEventListener('click', function() {
    li.remove();
});

li.appendChild(deletebtn);
tasklist.appendChild(li);
taskinput.value = '';
li.addEventListener('click', function() {
    li.classList.toggle('completed');
    
});
});
