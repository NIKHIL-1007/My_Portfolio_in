import { useEffect, useState } from 'react';

interface Droplet {
  id: number;
  left: number;
  duration: number;
  delay: number;
  drift: number;
}

interface Bubble {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
}

export const CinematicEffects = () => {
  const [droplets, setDroplets] = useState<Droplet[]>([]);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    // Generate water droplets
    const newDroplets: Droplet[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 2 + Math.random() * 4,
      delay: Math.random() * 5,
      drift: (Math.random() - 0.5) * 100,
    }));

    // Generate bubbles
    const newBubbles: Bubble[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 10 + Math.random() * 30,
      duration: 3 + Math.random() * 6,
      delay: Math.random() * 8,
    }));

    setDroplets(newDroplets);
    setBubbles(newBubbles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Ambient lighting overlay */}
      <div className="absolute inset-0 bg-gradient-ambient opacity-30" />
      
      {/* Water droplets */}
      {droplets.map((droplet) => (
        <div
          key={`droplet-${droplet.id}`}
          className="water-droplet"
          style={{
            left: `${droplet.left}%`,
            '--fall-duration': `${droplet.duration}s`,
            '--fall-delay': `${droplet.delay}s`,
            '--drift': `${droplet.drift}px`,
          } as React.CSSProperties}
        />
      ))}
      
      {/* Floating bubbles */}
      {bubbles.map((bubble) => (
        <div
          key={`bubble-${bubble.id}`}
          className="bubble"
          style={{
            left: `${bubble.left}%`,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            '--float-duration': `${bubble.duration}s`,
            '--float-delay': `${bubble.delay}s`,
          } as React.CSSProperties}
        />
      ))}
      
      {/* Neon glow spots */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-3/4 right-1/3 w-24 h-24 bg-accent/15 rounded-full blur-2xl animate-pulse delay-1000" />
      <div className="absolute bottom-1/4 left-1/2 w-40 h-40 bg-primary-glow/10 rounded-full blur-3xl animate-pulse delay-2000" />
    </div>
  );
};