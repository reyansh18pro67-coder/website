const canvas = document.getElementById('mithilaCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function drawMithilaPattern() {
    ctx.strokeStyle = '#b22222';
    ctx.lineWidth = 1;
    ctx.beginPath();
    
    // Create procedural "border" lines
    for(let i = 0; i < canvas.width; i += 40) {
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 20, 20);
        ctx.lineTo(i + 40, 0);
    }
    ctx.stroke();
}

window.addEventListener('load', drawMithilaPattern);