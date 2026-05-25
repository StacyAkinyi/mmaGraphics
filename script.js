const canvas = document.getElementById('renderCanvas');
const ctx = canvas.getContext('2d');

let angle = 0; // Data for our Geometry Stage

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

let mouse = { x: 0, y: 0 };

window.addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

window.addEventListener('resize', resize);
resize();

function animate() {
    // --- STAGE 1: APPLICATION STAGE ---
    //calculate the "state" of our world.
    // We use a Sine wave to create a smooth pulsing effect (Image Acquisition of data).
    const time = Date.now() * 0.005;
    const pulse = Math.sin(time) * 20 + 50; // Oscillation between 30 and 70
    
    // Clear the background (preparing the pixel grid)
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // --- STAGE 2: GEOMETRY STAGE ---
    // We move the "drawing pen" to the center of the screen (Translation).
    // This is a geometric transformation of the coordinate system.
    ctx.save(); 
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(time * 0.2); // Adding a rotation transformation

    // --- STAGE 3: RASTERIZATION STAGE ---
    // Now we convert our math into actual pixels.
    // We draw a star-like shape using a path.
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        // More geometry math for the star vertices
        ctx.lineTo(Math.cos((i * 0.8) * Math.PI) * pulse, 
                   Math.sin((i * 0.8) * Math.PI) * pulse);
    }
    ctx.closePath();

    // Applying Color Theory (Image Enhancement)
    ctx.fillStyle = "cyan";
    ctx.shadowBlur = 20;
    ctx.shadowColor = "cyan";
    ctx.fill(); // This is the final rasterization call
    
    ctx.restore(); // Reset coordinates for the next object

    // --- STAGE 1: APPLICATION STAGE (Object 2) ---
    // We use the mouse coordinates we captured earlier.
    // We'll add a little "delay" math to make the movement feel smooth.
    const orbSize = 30;

    // --- STAGE 2: GEOMETRY STAGE (Object 2) ---
    // We are positioning this object based on the mouse's X and Y.
    // No complex rotation here, just direct translation to mouse space.
    ctx.save();
    ctx.translate(mouse.x, mouse.y);

    // --- STAGE 3: RASTERIZATION STAGE (Object 2) ---
    // Drawing a glowing orb using a Radial Gradient (Image Enhancement).
    let gradient = ctx.createRadialGradient(0, 0, 5, 0, 0, orbSize);
    gradient.addColorStop(0, "white");     // Core color
    gradient.addColorStop(1, "magenta");   // Edge color

    ctx.beginPath();
    ctx.arc(0, 0, orbSize, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "magenta";
    ctx.fill();
    
    ctx.restore();

    requestAnimationFrame(animate);
}

animate();