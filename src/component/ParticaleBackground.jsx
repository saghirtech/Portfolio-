import React, { useEffect, useRef } from "react";

const ParticaleBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        const parent = canvas.parentElement;

        let particles = [];
        const colors = [
            "rgba(255, 255, 255, 0.86)",
            "rgba(255, 255, 255, 0.6)",
        ];

        let width = 0;
        let height = 0;

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.radius = Math.random() * 2 + 1;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
            }

            draw() {
                context.beginPath();
                context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                context.shadowBlur = 8;
                context.shadowColor = this.color;
                context.fillStyle = this.color;
                context.fill();
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;

                this.draw();
            }
        }

        function createParticles() {
            const area = width * height;
            const count = Math.max(40, Math.min(120, Math.floor(area / 18000)));
            particles = Array.from({ length: count }, () => new Particle());
        }

        function handleResize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = parent ? parent.clientWidth : window.innerWidth;
            height = parent ? parent.clientHeight : window.innerHeight;

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);

            context.setTransform(dpr, 0, 0, dpr, 0, 0);
            createParticles();
        }

        handleResize();
        window.addEventListener("resize", handleResize);

        let animationId;
        function animate() {
            context.clearRect(0, 0, width, height);
            particles.forEach((p) => p.update());
            animationId = requestAnimationFrame(animate);
        }

        animate();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
        />
    );
};

export default ParticaleBackground;