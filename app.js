// Get HTML elements
const input = document.getElementById("input");
const btn = document.getElementById("btn");
const todoList = document.getElementById("todoList");

// Add Task
btn.addEventListener("click", function() {
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.textContent = taskText;

  // Create Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit");

  // Create Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete");

  // Add buttons to li
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  // Add li to ul
  todoList.appendChild(li);

  // Clear input field
  input.value = "";

  // Delete Task
  deleteBtn.addEventListener("click", function() {
    li.remove();
  });

  // Edit Task
  editBtn.addEventListener("click", function() {
    const newText = prompt("Edit your task:", li.firstChild.textContent);
    if (newText !== null && newText.trim() !== "") {
      li.firstChild.textContent = newText;
    }
  });
});
