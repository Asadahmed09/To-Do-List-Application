let taskName = document.querySelector("input");
let submitButton = document.querySelector("#sbmt");
let list = document.querySelector(".tasks");
let form = document.querySelector("form");
submitButton.addEventListener("click", function (event) {
	event.preventDefault();
  let taskDiv = document.createElement("div");
	let item = document.createElement("span");
	let delbutton = document.createElement("button");
	delbutton.innerText = "delete";
	delbutton.classList.add("delete");
  taskDiv.classList.add("taskdiv")
	item.innerText = taskName.value;
	taskDiv.append(item,delbutton);
  list.appendChild(taskDiv);
	taskName.value = "";
});
list.addEventListener("click",function(event){
	console.dir(event.target.tagName);
  if(event.target.tagName=="BUTTON")
  {
    event.target.parentElement.remove();
  }
})