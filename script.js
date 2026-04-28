const phrases = [
"Graxias x estar conmigo amor 🤍",
"Te amo con todo mi corazon, eres mi luz 💞",
"Estemos juntos x siempre y para siempre💖",
"Eres mi niña preciosha, hermosha, linda, guapa y obviamente la mejor del mundo ✨",
"Espero que sigamos creando mas recuerdos juntos hasta el dia que te vea ❤️",
"Quien es mi niña tiquita 🥺?",
"Te amo hoy, te amo mañana, te amo x siempre amor de mi vida, nunca me dejes y feliz 3 mesesitos 🎉💘"
];

let index = 0;
const phraseElement = document.getElementById("phrase");

function changePhrase() {
  phraseElement.textContent = phrases[index];
  index = (index + 1) % phrases.length;
}

setInterval(changePhrase, 3000);
changePhrase();

// simple stars
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 100; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.5
  });
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  stars.forEach(s => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}

drawStars();
