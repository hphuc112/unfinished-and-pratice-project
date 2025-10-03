const todoList = [{
    name: 'An uong',
    date: '2023-13-07'
}, {
    name: 'Xem phim',
    date: '2023-14-07'
}]

renderTodoList()

function renderTodoList(){
    let todoListHTML = ''
    for(let i=0; i<todoList.length;i++){
        const todoObject = todoList[i]
//      const name = todoObject.name
        const { name, date } = todoObject
        const html = `
            <p>
                ${name} ${date}
                <button onclick="
                    todoList.splice(${i},1)
                    renderTodoList()
                ">Delete</Button>
            </p>
        `
        todoListHTML = todoListHTML + html
    }
    console.log(todoListHTML)
    document.querySelector('.js-todo-list').innerHTML = todoListHTML
}

function addTodo(){
     
    const input = document.querySelector('.js-todo')
    const name = input.value

    const dateInput = document.querySelector('.js-date')
    const date = dateInput.value
    
    todoList.push({name,date})
    console.log(todoList)
    
    renderTodoList()
}


