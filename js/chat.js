

const chatBox = document.getElementById("chat-box");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");


function addMessage(author, text) {
const div = document.createElement("div");
div.className = "chat-message";
div.innerHTML = `<strong>${author}:</strong> ${text}`;
chatBox.appendChild(div);
chatBox.scrollTop = chatBox.scrollHeight;
}


chatSend.addEventListener("click", () => {
const text = chatInput.value.trim();
if (!text) return;
addMessage("Vous", text);
chatInput.value = "";


setTimeout(() => {
addMessage("Bot", "Merci pour votre message ! Nous reviendrons vers vous rapidement.");
}, 1000);
});
