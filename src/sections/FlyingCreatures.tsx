import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface Creature {
  id: number;
  x: number;
  y: number;
  type: 'dragon' | 'bird' | 'butterfly';
  direction: 1 | -1;
  speed: number;
  size: number;
}

const FlyingCreatures = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const creaturesRef = useRef<Creature[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create initial creatures
    const creatures: Creature[] = [];
    const creatureTypes: ('dragon' | 'bird' | 'butterfly')[] = ['dragon', 'bird', 'bird', 'butterfly', 'butterfly'];
    
    for (let i = 0; i < 5; i++) {
      creatures.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: 50 + Math.random() * 200,
        type: creatureTypes[i],
        direction: Math.random() > 0.5 ? 1 : -1,
        speed: 0.5 + Math.random() * 1,
        size: 20 + Math.random() * 20,
      });
    }
    creaturesRef.current = creatures;

    // Create DOM elements for creatures
    creatures.forEach((creature) => {
      const el = document.createElement('div');
      el.id = `creature-${creature.id}`;
      el.className = 'absolute pointer-events-none transition-transform';
      el.style.left = `${creature.x}px`;
      el.style.top = `${creature.y}px`;
      el.style.fontSize = `${creature.size}px`;
      el.style.zIndex = '15';
      el.style.opacity = '0.7';
      
      // Set emoji based on type
      switch (creature.type) {
        case 'dragon':
          el.textContent = '🐉';
          break;
        case 'bird':
          el.textContent = creature.direction === 1 ? '🕊️' : '🕊️';
          break;
        case 'butterfly':
          el.textContent = '🦋';
          break;
      }
      
      container.appendChild(el);

      // Animate with GSAP
      const animateCreature = () => {
        const newX = creature.direction === 1 
          ? window.innerWidth + 100 
          : -100;
        
        const duration = (window.innerWidth / creature.speed) / 60;

        gsap.to(el, {
          x: newX - creature.x,
          y: `+=${Math.sin(Date.now() * 0.001) * 30}`,
          duration: duration,
          ease: 'none',
          onComplete: () => {
            // Reset position and continue
            creature.x = creature.direction === 1 ? -100 : window.innerWidth + 100;
            creature.y = 50 + Math.random() * 200;
            creature.direction = Math.random() > 0.5 ? 1 : -1;
            
            gsap.set(el, {
              x: 0,
              left: creature.x,
              top: creature.y,
              scaleX: creature.direction,
            });
            
            animateCreature();
          },
        });

        // Add floating animation
        gsap.to(el, {
          y: '+=20',
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      };

      // Start animation with delay
      gsap.delayedCall(Math.random() * 5, animateCreature);
    });

    return () => {
      // Cleanup
      creatures.forEach((creature) => {
        const el = document.getElementById(`creature-${creature.id}`);
        if (el) {
          gsap.killTweensOf(el);
          el.remove();
        }
      });
    };
  }, []);

  // Spawn new creatures periodically
  useEffect(() => {
    const spawnInterval = setInterval(() => {
      const container = containerRef.current;
      if (!container) return;

      // Only spawn if we have less than 8 creatures
      if (container.children.length >= 8) return;

      const id = Date.now();
      const direction = Math.random() > 0.5 ? 1 : -1;
      const type = Math.random() > 0.6 ? 'dragon' : Math.random() > 0.5 ? 'bird' : 'butterfly';
      const size = 20 + Math.random() * 20;
      const y = 50 + Math.random() * 300;
      const x = direction === 1 ? -100 : window.innerWidth + 100;

      const el = document.createElement('div');
      el.id = `creature-${id}`;
      el.className = 'absolute pointer-events-none';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.fontSize = `${size}px`;
      el.style.zIndex = '15';
      el.style.opacity = '0.7';

      switch (type) {
        case 'dragon':
          el.textContent = '🐉';
          break;
        case 'bird':
          el.textContent = '🕊️';
          break;
        case 'butterfly':
          el.textContent = '🦋';
          break;
      }

      container.appendChild(el);

      const duration = (window.innerWidth / (0.5 + Math.random())) / 50;

      gsap.to(el, {
        x: direction === 1 ? window.innerWidth + 200 : -(window.innerWidth + 200),
        duration: duration,
        ease: 'none',
        onComplete: () => {
          el.remove();
        },
      });

      gsap.to(el, {
        y: '+=30',
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

    }, 8000);

    return () => clearInterval(spawnInterval);
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[15] overflow-hidden"
    />
  );
};

export default FlyingCreatures;
