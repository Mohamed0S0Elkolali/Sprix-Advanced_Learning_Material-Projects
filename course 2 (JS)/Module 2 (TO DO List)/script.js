/*
put HTML elements in variables so I can manipulate them and added
initial starting values
*/
const taskInput = document.getElementById("taskTitleInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskCounter = document.getElementById("taskCounter");
const taskContainer = document.getElementById("taskContainer");
const resetTaskBtn = document.getElementById("resetTaskBtn");
let count = 0;
let task = "";
let deletedTask;
let deleteTaskBtn;

/*
verified the title input for length and empty values,
and update `taskCounter` with messages to help guide the user
*/
function verifyTitleInput() {
  if (count > 5) {
    taskCounter.textContent = "Please delete some tasks to make more space.";
    taskInput.value = "";
    return;
  } else if (taskInput.value === "") {
    taskCounter.textContent = "Please don't leave the input field empty";
    taskInput.value = "";
    return;
  } else if (taskInput.value.length < 3) {
    taskCounter.textContent = "The task's title is too short";
    taskInput.value = "";
    return;
  } else if (taskInput.value.length > 19) {
    taskCounter.textContent = "The task's title is too long";
    taskInput.value = "";
  } else {
    return 0;
  }
}
/*
verify the task info input before converting it into text
*/
function verifyTaskInput(input) {
  if (input.value === "") {
    taskCounter.textContent = "Please don't leave the input field empty";
    input.value = "";
    return;
  } else if (input.value.length < 3) {
    taskCounter.textContent = "The task's info is too short";
    input.value = "";
    return;
  } else if (input.value.length == 0) {
    taskCounter.textContent = "The task's info is too long";
    input.value = "";
  } else {
    return 0;
  }
}

/*
create a new task with a title, an editable info input,
and a delete button; attach event handlers for delete and info change
*/
function addTask() {
  let taskCount = count;
  const taskSection = document.createElement("section");
  taskSection.id = `task${taskCount}`;
  taskSection.className = "task";

  const taskTitle = document.createElement("h5");
  taskTitle.className = "taskTitle";
  taskTitle.textContent = taskInput.value;

  const taskInfoInput = document.createElement("input");
  taskInfoInput.type = "text";
  taskInfoInput.className = "taskInput";
  taskInfoInput.id = `task${taskCount}Input`;
  taskInfoInput.placeholder = "task's info";

  const deleteTaskBtn = document.createElement("button");
  deleteTaskBtn.className = "taskBtn";
  deleteTaskBtn.id = `deleteTaskBtn${taskCount}`;
  deleteTaskBtn.textContent = "Delete";

  taskSection.appendChild(taskTitle);
  taskSection.appendChild(taskInfoInput);
  taskSection.appendChild(deleteTaskBtn);
  taskContainer.appendChild(taskSection);

  deleteTaskBtn.addEventListener("click", () => {
    deleteTask(taskCount);
    count--;
    changeTaskCount(taskCount);
  });

  taskInfoInput.addEventListener("change", () => {
    if (verifyTaskInput(taskInfoInput) !== 0) {
      return;
    } else {
      const taskInfoText = document.createElement("p");
      taskInfoText.classList = "taskInfoText";
      taskInfoText.textContent = taskInfoInput.value;
      taskSection.insertBefore(taskInfoText, deleteTaskBtn);
      taskInfoInput.remove();
    }
  });

  taskInput.value = "";
  count++;
  changeTaskCount(count);
}
/*
update the task counter text
*/
function changeTaskCount(input) {
  taskCounter.innerText = `Tasks Added: ${input}`;
}

/*
remove the task section with the matching id
*/
function deleteTask(input) {
  taskContainer.removeChild(document.getElementById(`task${input}`));
}

/*
clear all tasks from the container and reset the input field
*/
function resetTasks() {
  taskContainer.textContent = "";
  taskInput.value = "";
  count = 0;
}

/*
attach click handlers to the add and reset buttons
*/
addTaskBtn.addEventListener("click", () => {
  if (verifyTitleInput() === 0) {
    addTask();
  } else {
    return;
  }
});
resetTaskBtn.addEventListener("click", () => {
  resetTasks();
});
