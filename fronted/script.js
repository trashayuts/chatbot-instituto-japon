async function sendMessage(){

let input = document.getElementById("userInput")

let text = input.value

let messages = document.getElementById("messages")

messages.innerHTML += "<p><b>Tú:</b> "+text+"</p>"

let response = await fetch("https://TU_BACKEND/chat",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({message:text})

})

let data = await response.json()

messages.innerHTML += "<p><b>Bot:</b> "+data.reply+"</p>"

input.value=""

}