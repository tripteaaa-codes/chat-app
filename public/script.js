// const socket = io();

// const sendBtn = document.getElementById("sendBtn");
// const messageInput = document.getElementById("message");
// const allMessages = document.getElementById("messages");

// socket.on("message", (message) => {

//     console.log(message);

//     const p = document.createElement("p");
//     p.innerText = message;

//     allMessages.appendChild(p);

//     allMessages.scrollTop = allMessages.scrollHeight;
// });

// sendBtn.addEventListener("click", () => {

//     const message = messageInput.value.trim();

//     if(message === "") return;

//     socket.emit("user-message", message);

//     messageInput.value = "";
//     messageInput.focus();
// });

// messageInput.addEventListener("keypress", (e) => {
//     if(e.key === "Enter"){
//         sendBtn.click();
//     }
// });

  
const socket = io();

let myId = "";

socket.on("connect", () => {
    myId = socket.id;
    console.log("Connected:", myId);
});

const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("message");
const allMessages = document.getElementById("messages");

socket.on("message", (data) => {

    const p = document.createElement("p");

    p.innerText = data.text;

    if (data.sender === myId) {
        p.classList.add("sender");
    } else {
        p.classList.add("receiver");
    }

    allMessages.appendChild(p);

    allMessages.scrollTop = allMessages.scrollHeight;
});

sendBtn.addEventListener("click", () => {

    const message = messageInput.value.trim();

    if (message === "") return;

    socket.emit("user-message", message);

    messageInput.value = "";
    messageInput.focus();
});

messageInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {
        sendBtn.click();
    }

});