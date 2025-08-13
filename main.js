function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") return;

    // Yangi div yaratish
    let taskDiv = document.createElement("div");
    taskDiv.className = "task";

    // H1 ichida matn chiqarish
    let title = document.createElement("h1");
    title.textContent = taskText;

    // EDIT tugmasi
    let editBtn = document.createElement("button");
    editBtn.textContent = "EDIT";
    editBtn.className = "edit-btn";
    editBtn.onclick = function() {
        let newText = prompt("Edit task:", title.textContent);
        if (newText !== null && newText.trim() !== "") {
            title.textContent = newText;
        }
    };

    // DELETE tugmasi
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "DELETE";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = function() {
        taskDiv.remove();
    };

    // Tugmalarni o‘rash
    let btnWrapper = document.createElement("div");
    btnWrapper.appendChild(editBtn);
    btnWrapper.appendChild(deleteBtn);

    // Barcha elementlarni divga qo‘shish
    taskDiv.appendChild(title);
    taskDiv.appendChild(btnWrapper);

    // Task ro‘yxatiga qo‘shish
    document.getElementById("taskList").appendChild(taskDiv);

    // Inputni tozalash
    input.value = "";
}
