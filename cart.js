let cart = []

function addToCart(name,price){

cart.push({name,price})

updateCart()

}

function updateCart(){

let cartItems = document.getElementById("cartItems")

let total = 0

cartItems.innerHTML=""

cart.forEach(item=>{

cartItems.innerHTML += `
<p>${item.name} - $${item.price}</p>
`

total += item.price

})

document.getElementById("total").innerText = total

}

function clearCart(){

cart=[]

updateCart()

}

function toggleCart(){

let menu = document.getElementById("cartMenu")

if(menu.style.display==="block"){

menu.style.display="none"

}else{

menu.style.display="block"

}

}