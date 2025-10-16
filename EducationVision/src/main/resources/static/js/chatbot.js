async function sendMessage(userMessage) {
  const res = await fetch("/api/chatbot/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: userMessage }),
  });

  const reply = await res.text();
  document.getElementById("chatbox").innerHTML += `<p><b>Bot:</b> ${reply}</p>`;
}
