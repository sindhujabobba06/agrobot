async function sendMessage() {
    let msg = document.getElementById("msg").value;

    let response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg })
    });

    let data = await response.json();

    let chatBox = document.getElementById("chat");
    chatBox.innerHTML += "<p><b>You:</b> " + msg + "</p>";
    chatBox.innerHTML += "<p><b>AgroBot:</b> " + data.reply + "</p>";
}
