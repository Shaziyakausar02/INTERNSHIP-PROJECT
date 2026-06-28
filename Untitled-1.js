let employees = JSON.parse(localStorage.getItem("employees")) || [];

let id = employees.length ? Math.max(...employees.map(e=>e.id))+1 : 1;

displayEmployees();

function addEmployee(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let department=document.getElementById("department").value;
let position=document.getElementById("position").value;
let status=document.getElementById("status").value;

if(name==""||email==""||department==""||position==""){
alert("Fill all fields");
return;
}

employees.push({
id:id++,
name,
email,
department,
position,
status
});

saveData();
displayEmployees();

document.getElementById("name").value="";
document.getElementById("email").value="";
document.getElementById("department").value="";
document.getElementById("position").value="";
}

function displayEmployees(){

let table=document.getElementById("employeeTable");
table.innerHTML="";

employees.forEach((emp,index)=>{

table.innerHTML+=`
<tr>
<td>${emp.id}</td>
<td>${emp.name}</td>
<td>${emp.email}</td>
<td>${emp.department}</td>
<td>${emp.position}</td>
<td>${emp.status}</td>

<td>
<button class="delete" onclick="deleteEmployee(${index})">
Delete
</button>
</td>

</tr>
`;

});

updateDashboard();
}

function deleteEmployee(index){

employees.splice(index,1);

saveData();

displayEmployees();

}

function searchEmployee(){

let search=document.getElementById("search").value.toLowerCase();

let rows=document.querySelectorAll("#employeeTable tr");

rows.forEach(row=>{

row.style.display=row.innerText.toLowerCase().includes(search)?"":"none";

});

}

function updateDashboard(){

document.getElementById("totalEmployees").innerText=employees.length;

document.getElementById("activeEmployees").innerText=
employees.filter(emp=>emp.status=="Active").length;

document.getElementById("leaveEmployees").innerText=
employees.filter(emp=>emp.status=="On Leave").length;

}

function saveData(){

localStorage.setItem("employees",JSON.stringify(employees));

}