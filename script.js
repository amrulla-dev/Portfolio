/* Typing Effect */
const words = ["Full-Stack Development", "Building Web Applications", "Solving Problems with Code"];
let i = 0, j = 0, current = "", isDeleting = false;
const typing = document.querySelector(".typing");

function typeEffect() {
    if (i < words.length) {
        if (!isDeleting && j <= words[i].length) {
            current = words[i].slice(0, j++);
        } else if (isDeleting && j >= 0) {
            current = words[i].slice(0, j--);
        }

        typing.textContent = current;

        if (j === words[i].length) isDeleting = true;
        if (j === 0 && isDeleting) {
            isDeleting = false;
            i++;
            if (i >= words.length) {
                i = 0;  // Reset and cycle back to first word
            }
        }
    }
    setTimeout(typeEffect, isDeleting ? 60 : 120);
}
typeEffect();

/* Network Background */
const canvas = document.getElementById("network");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let points = [];
for (let i = 0; i < 80; i++) {
    points.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: Math.random() - 0.5,
        dy: Math.random() - 0.5
    });
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    points.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#999";
        ctx.fill();

        points.forEach(q => {
            let dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist < 120) {
                ctx.strokeStyle = "rgba(150,150,150,0.2)";
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.stroke();
            }
        });
    });
    requestAnimationFrame(animate);
}
animate();
