let input = document.getElementById('taskInput');
let addBtn = document.getElementById('addBtn');
let clearBtn = document.getElementById('clearBtn');
let list = document.getElementById('taskList');
let errorMsg = document.getElementById('errorMsg');

addBtn.addEventListener("click", function(){
    errorMsg.textContent = "";
    let text = input.value.trim();

    if(text === ""){
        errorMsg.textContent = 'Add some text in the input!';
        return;
    }

    addText(text);
    input.value = "";
    savelist();
});

clearBtn.addEventListener("click", function(){
    clearList();

});

function addText(text) {
    let li = document.createElement('li');
    li.textContent = text;

    let delBtn = document.createElement('button');
    delBtn.textContent = "Delete";

    delBtn.addEventListener("click", function(){
        li.remove();
        savelist();
    });

    li.appendChild(delBtn);
    list.appendChild(li);
}

function clearList() {
    localStorage.setItem('tasks', JSON.stringify([]));
    list.replaceChildren();
}

function savelist() {
    let tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push(li.firstChild.textContent);
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadList() {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks.forEach(task => addText(task));
}

loadList();