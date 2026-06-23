
// SOHKPLAUD
// PLAUD

const newTodoInput = document.getElementById("newTodoInput");
const todoList = document.getElementById("todoList");
const addTodoBtn = document.getElementById("addTodoBtn");

addTodoBtn.addEventListener("click",()=>{
    const newTodoText = newTodoInput.value;

    if(newTodoText!==""){
        const newTodoItem = document.createElement("li");
        newTodoItem.innerText = newTodoText;
        const deleteTodoBtn = document.createElement("button");
        deleteTodoBtn.innerText = "X";

        
    }
})