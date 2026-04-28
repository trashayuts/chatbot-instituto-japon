function sendMessage() {
  const input = document.getElementById("input");
  const chat = document.getElementById("chat");

  const message = input.value;

  if (!message) return;

  chat.innerHTML += `<p><strong>Tú:</strong> ${message}</p>`;

  let reply = "No tengo esa información.";

  if (message.toLowerCase().includes("horario")) {
    reply = "El horario de pagos es de lunes a viernes de 08:00 a 17:00.";
  }

  if (message.toLowerCase().includes("pago")) {
    reply = "Puedes pagar por transferencia, depósito o en ventanilla.";
  }

  if (message.toLowerCase().includes("correo")) {
    reply = "Puedes enviar comprobantes al correo: finanzas@institutojapon.edu.ec";
  }

  chat.innerHTML += `<p><strong>Bot:</strong> ${reply}</p>`;

  input.value = "";
}
window.addEventListener("scroll", () => {
  const elements = document.querySelectorAll(".reveal");

  elements.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 50) {
      el.classList.add("active");
    }
  });
});
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");

  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});