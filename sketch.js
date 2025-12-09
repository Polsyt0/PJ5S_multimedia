    let particles = [];
    const NUM = 220;
    let canvasW, canvasH;

    function setup() {
    const wrapper = document.getElementById('p5-wrapper');
    canvasW = window.innerWidth;
    canvasH = window.innerHeight;
    const cnv = createCanvas(canvasW, canvasH);
    cnv.parent('p5-wrapper');
    pixelDensity(1);

    for (let i = 0; i < NUM; i++) {
        particles.push(new Particle(random(width), random(height)));
    }
    }

    function windowResized() {
    canvasW = window.innerWidth;
    canvasH = window.innerHeight;
    resizeCanvas(canvasW, canvasH);
    }

    function draw() {
    clear();
    setGradientBackground();

    for (let p of particles) {
        p.behave();
        p.update();
        p.display();
    }

    strokeWeight(0.6);
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
        let d = dist(particles[i].pos.x, particles[i].pos.y, particles[j].pos.x, particles[j].pos.y);
        if (d < 90) {
            let alpha = map(d, 0, 90, 0.35, 0);
            stroke(100, 180, 255, 255 * alpha);
            line(particles[i].pos.x, particles[i].pos.y, particles[j].pos.x, particles[j].pos.y);
        }
        }
    }
    }

    function setGradientBackground() {
    noFill();
    for (let i = 0; i <= height; i += 8) {
        stroke(3, 6, 18, 255 * (0.06 + 0.12 * sin(frameCount * 0.005 + i * 0.01)));
        strokeWeight(14);
        line(0, i, width, i);
    }
    }

    class Particle {
    constructor(x, y) {
        this.pos = createVector(x, y);
        this.vel = p5.Vector.random2D().mult(random(0.2, 1.2));
        this.acc = createVector(0, 0);
        this.r = random(1.2, 2.8);
    }

    behave() {
        let mouse = createVector(mouseX, mouseY);
        let dir = p5.Vector.sub(mouse, this.pos);
        let d = dir.mag();
        if (d < 1) d = 1;
        dir.normalize();

        let center = createVector(width / 2, height / 2);
        let centDir = p5.Vector.sub(center, this.pos).mult(0.0008);
        this.applyForce(centDir);

        if (mouseIsPressed) {
        let strength = map(d, 0, 300, 0.8, 0.0);
        let f = dir.copy().mult(strength * 0.8);
        this.applyForce(f);
        } else {
        if (d < 140) {
            let strength = map(d, 0, 140, -1.4, 0);
            let f = dir.copy().mult(strength * 0.6);
            this.applyForce(f);
        }
        }

        this.vel.mult(0.992);
    }

    applyForce(f) {
        this.acc.add(f);
    }

    update() {
        this.vel.add(this.acc);
        this.pos.add(this.vel);
        this.acc.mult(0);

        if (this.pos.x < -20) this.pos.x = width + 20;
        if (this.pos.x > width + 20) this.pos.x = -20;
        if (this.pos.y < -20) this.pos.y = height + 20;
        if (this.pos.y > height + 20) this.pos.y = -20;
    }

    display() {
        noStroke();
        let speed = this.vel.mag();
        let alpha = map(speed, 0, 3, 120, 255);
        fill(100, 180, 255, alpha * 0.9);
        circle(this.pos.x, this.pos.y, this.r * 2.2);
    }
    }
