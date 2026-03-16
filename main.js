const tbody = document.getElementById("tbody")

const todos = [
{
id:1,
task:"Review quarterly budget proposal",
priority:"High",
completed:false,
category:"Finance"
},
{
id:2,
task:"Schedule dental appointment",
priority:"Medium",
completed:true,
category:"Personal"
},
{
id:3,
task:"Debug login authentication flow",
priority:"Low",
completed:false,
category:"Work"
}
]

for(let todo of todos){

let className = ""

if(todo.completed){
className = "completed"
}
else if(!todo.completed && todo.priority === "Low"){
className = "low-priority"
}

let tr = `
<tr class="${className}">
<td>${todo.id}</td>
<td>${todo.task}</td>
<td>${todo.priority}</td>
<td>${todo.completed}</td>
<td>${todo.category}</td>
</tr>
`

tbody.innerHTML += tr

}