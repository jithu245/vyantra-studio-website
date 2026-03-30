/**
 * Laser Flow Background - Optimized for Performance
 * Reduced particle count on mobile, uses requestAnimationFrame efficiently
 */
const initLaserFlow = () => {
    const canvas = document.getElementById('laser-flow-canvas');
    // Detect mobile for performance optimization
    const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) || window.innerWidth < 768;
    
    // STRATEGIC FIX: Completely stop if mobile to solve lagging as requested
    if (isMobile) {
        if (canvas) canvas.style.display = 'none';
        return;
    }

    const ctx = canvas.getContext('2d');
    
    let width, height;
    let lasers = [];
    let animationId = null;
    
    const maxLasers = isMobile ? 20 : 40; // Reduced from 60

    const colors = [
        'rgba(0, 240, 255, 0.3)',
        'rgba(112, 0, 255, 0.3)',
        'rgba(255, 255, 255, 0.08)',
        'rgba(0, 240, 255, 0.08)'
    ];

    const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    };

    // Debounced resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 150);
    });
    resize();

    class Laser {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.length = Math.random() * 150 + 40;
            this.speed = Math.random() * 2 + 0.8;
            this.angle = Math.PI / 4;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.thickness = Math.random() * 1.5 + 0.5;

            if (Math.random() > 0.5) {
                this.x = Math.random() * width;
                this.y = -this.length;
            } else {
                this.x = -this.length;
                this.y = Math.random() * height;
            }
        }

        update() {
            this.x += Math.cos(this.angle) * this.speed;
            this.y += Math.sin(this.angle) * this.speed;

            if (this.x > width + this.length || this.y > height + this.length) {
                this.reset();
            }

            this.angle += (Math.random() - 0.5) * 0.008;
        }

        draw() {
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            
            const endX = this.x - Math.cos(this.angle) * this.length;
            const endY = this.y - Math.sin(this.angle) * this.length;
            
            ctx.lineTo(endX, endY);
            ctx.strokeStyle = this.color;
            ctx.lineWidth = this.thickness;
            ctx.lineCap = 'round';

            // Simplified glow - reduced blur for perf
            if (!isMobile) {
                ctx.shadowBlur = 8;
                ctx.shadowColor = this.color;
            }

            ctx.stroke();
            ctx.shadowBlur = 0;
        }
    }

    for (let i = 0; i < maxLasers; i++) {
        lasers.push(new Laser());
    }

    const animate = () => {
        ctx.clearRect(0, 0, width, height);

        lasers.forEach(laser => {
            laser.update();
            laser.draw();
        });

        animationId = requestAnimationFrame(animate);
    };

    // Start animation only when tab is visible
    const handleVisibility = () => {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            animate();
        }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    animate();
};

document.addEventListener('DOMContentLoaded', initLaserFlow);
