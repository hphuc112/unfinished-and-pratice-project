
let todoList = JSON.parse(localStorage.getItem("myObject")) || {

}

renderTodoList()

function renderTodoList(){
    let todoListHTML = ''
    for (let i=0; i<todoList.length; i++){
        const todoObject = todoList[i] //Choi game, Xem TV

        // const name = todoObject.name
        // const creator = todoObject.creator
        const { id, name, date, phoneNumber } = todoObject

        const html = `
            <div>${i+1}</div> 
            <div>${id} </div>
            <div>${name}</div>
            <div>${date}</div>
            <div>${phoneNumber}</div>

            <button onclick="
                todoList.splice(${i}, 1);

                renderTodoList();
            ">Delete</button>
        `
        // Choi game, Nguyen Van A -> <p>...</p>
        todoListHTML += html
    
    }
    window.localStorage.setItem("myObject", JSON.stringify(todoList))
    window.localStorage.getItem('myObject')

    console.log(todoListHTML)
    
    document.querySelector('.js-todo-list').innerHTML = todoListHTML
}

function addTodo() {
    const inputElement = document.querySelector('.js-id-input')
    const id = inputElement.value

    const inputName = document.querySelector('.js-name-input')
    const name = inputName.value

    const innputBirthday = document.querySelector('.js-date-input')
    const date = innputBirthday.value

    const inputPhoneNumber = document.querySelector('.js-phonenumber-input')
    const phoneNumber = inputPhoneNumber.value

    let yearDate = 2024 
    let monthDate = 3
    let dayDate = 12 

    // if (id === newObject.id){
    //     localStorage.removeItem('newObject')
    // }

    if (id === ''){
        alert("ID cant be empty")
        return renderTodoList()
    }

    else if (name === '' || name.length < 5 || name.length > 15 || !isNaN(name)){
        alert("Name must be from 5 to 15 characters and must not be a number")
        return renderTodoList()
    }
    else if (    
            yearDate - date.slice(0,4) < 18 ||
            yearDate > 2024
            ){
        alert("Student must be 18 years old - check year")
        return renderTodoList()
    
    }
    else if (     
        monthDate - date.slice(5,7) < 0
        ){
    alert("Student must be 18 years old - check month")
    return renderTodoList()

    }
    else if (    
        dayDate - date.slice(8,10) < 0
    ){
    alert("Student must be 18 years old - check day")
    return renderTodoList()
    }
    else if (phoneNumber.length != 10 || isNaN(phoneNumber)){
        alert("Phone number must be 10 numbers")
        return renderTodoList()      
    }

    //todoList.push(name)
    todoList.push(
        {
        id, name, date, phoneNumber
        }
    )

 
    // console.log(todoList)

    inputElement.value = '' 
    inputName.value = ''
    inputPhoneNumber.value = ''

    renderTodoList()

}





