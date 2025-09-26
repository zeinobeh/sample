let $ = document
const inputElem = $.getElementById('todoInput')
const addButton = $.getElementById('addButton')
const clearButton = $.getElementById('clearButton')
const todoListElem = $.getElementById('todoList')

let todosArray = []

function addNewTodo(){
    let newTodoTitle = inputElem.value
    let newTodoObj = {
        id: todosArray.length +1,
        title: newTodoTitle,
        complete: false
    }

    inputElem.value=''

    todosArray.push( newTodoObj)

    localStorage.setItem('todos',JSON.stringify(todosArray))

    // todosGenerator(todosArray)
    getLocalStorage()

    inputElem.focus()

}



function clearAll(){
    todosArray= []
    localStorage.clear()
    todoListElem.innerHTML=''
}

function todosGenerator(todosList) {
    let newTodoLiElem, newTodoSpan, newTodoCompleteBtn, newTodoDeleteBtn
    
    todoListElem.innerHTML=''

    todosList.forEach(function(todo){

        newTodoLiElem=$.createElement("li")
        newTodoLiElem.className='todo-item'

        newTodoSpan= $.createElement("span")
        newTodoSpan.className='task-text'
        newTodoSpan.innerHTML=todo.title

        newTodoCompleteBtn = $.createElement("button")
        newTodoCompleteBtn.className='btn complete-btn'

        newTodoDeleteBtn = $.createElement("button")
        newTodoDeleteBtn.className='btn delete-btn'

        newTodoLiElem.append(newTodoSpan,newTodoCompleteBtn,newTodoDeleteBtn)
        todoListElem.append(newTodoLiElem)
    })   
}

function getLocalStorage(){
    let localStorageTodos= JSON.parse(localStorage.getItem('todos'))
   
    if(localStorageTodos){
        todosArray=localStorageTodos
    }else {
        todosArray= []
    }
    todosGenerator(todosArray)
}


addButton.addEventListener('click',addNewTodo)
clearButton.addEventListener('click', clearAll)
window.addEventListener('load',getLocalStorage)
