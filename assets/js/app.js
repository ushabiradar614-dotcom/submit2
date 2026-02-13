const cl = console.log;

const todoForm = document.getElementById("todoForm")
const todoItemControl = document.getElementById("todoItem") 
const todoList = document.getElementById("todoList")
const updateTodoBtn = document.getElementById("updateTodoBtn")
const addTodoBtn = document.getElementById("addTodoBtn")




//If ther is data in DB then get todo data from DB (localStorage)
let todoArr;
if(localStorage.getItem('todoArr')){
   todoArr =  JSON.parse(localStorage.getItem('todoArr'))
}else{
	todoArr = []
}
	

cl(todoArr)


const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}

const createLists = arr=>{
	let result="";
	todoArr.forEach(todo=>{
		result+=`<li class="list-group-item d-flex justify-content-between" id=${todo.todoId}>
									<strong>${todo.todoItem}</strong>
									<div>
										<i class="fas fa-edit text-success" onclick="onEdit(this)"></i>
										<i class="fas fa-trash-alt text-danger" onclick="onRemove(this)"></i>
									</div>
								</li>`
	})
	
	todoList.innerHTML= result;
}

createLists(todoArr)

let EDIT_ID

const onEdit =(ele)=> {
	EDIT_ID = ele.closest("li").id
	cl(EDIT_ID)
	
	let EDIT_OBJ = todoArr.find(todo=>{
		return todo.todoId === EDIT_ID;
		
	})
	
	cl(EDIT_OBJ)
	
	todoItemControl.value = EDIT_OBJ.todoItem;
	
	updateTodoBtn.classList.remove("d-none")
	addTodoBtn.classList.add("d-none")
}


const onRemove = (ele)=>{
	
	let getConfirm = confirm(`Are you sure, you want to remove this todoItem`)
	cl(getConfirm)
	
	if(getConfirm === true){
		 let REMOVED_ID = ele.closest("li").id;
		 cl(REMOVED_ID)
		 
		 let getIndex = todoArr.findIndex(todo=>{
			 return todo.todoId === REMOVED_ID;
			 
		 })
		 
		 todoArr.splice(getIndex,1)
		 
		 ele.closest("li").remove()
		 
	}
}


const ontodoSubmit =(eve)=>{
	eve.preventDefault()
	// cl(`submited!!`)
	
		let todoObj={
			todoItem:todoItemControl.value,
			todoId:uuid()
		}
		cl(todoObj)
		todoForm.reset()
		
		todoArr.unshift(todoObj)
		
		// createLists(todoArr)
		
		let li = document.createElement("li");
		li.className = `list-group-item d-flex justify-content-between`;
		li.id = todoObj.todoId;
		li.innerHTML =`
					<strong>${todoObj.todoItem}</strong>
					<div>
						<i class="fas fa-edit text-success" onclick="onEdit(this)"></i>
						<i class="fas fa-trash-alt text-danger" onclick="onRemove(this)"></i>
					</div>
								`
	todoList.append(li)
}


const onTodoUpdate = (eve)=>{
	let UPDATE_ID = EDIT_ID
	
	let UPDATE_OBJ ={
		todoItem:todoItemControl.value,
		todoId:UPDATE_ID
	}
	cl(UPDATE_OBJ)
	todoForm.reset();
	
	let getIndex = todoArr.findIndex(todo=>{
		return todo.todoId === UPDATE_ID
	})
	cl(getIndex)
	
	todoArr[getIndex] = UPDATE_OBJ
	
	let li = document.getElementById(UPDATE_ID)
	li.firstElementChild.textContent = UPDATE_OBJ.todoItem
	
	updateTodoBtn.classList.add("d-none")
	addTodoBtn.classList.remove("d-none")
	
}
todoForm.addEventListener("submit",ontodoSubmit)
updateTodoBtn.addEventListener("click",onTodoUpdate)



