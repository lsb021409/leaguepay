function addTransaction(){

let list = document.getElementById("transactions")

let item = document.createElement("li")

item.textContent = "League transaction #" + (list.children.length + 1)

list.appendChild(item)

}