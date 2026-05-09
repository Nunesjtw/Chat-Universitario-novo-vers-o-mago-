"use client"

import { useEffect, useState } from 'react'

interface Ember {
  id: number
  x: number
  size: number
  delay: number
  duration: number
  opacity: number
}

export function EmberParticles() {
  const [embers, setEmbers] = useState<Ember[]>([])

  useEffect(() => {
    const generateEmbers = () => {
      const newEmbers: Ember[] = []
      for (let i = 0; i < 50; i++) {
        newEmbers.push({
          id: i,
          x: Math.random() * 100,
          size: Math.random() * 4 + 2,
          delay: Math.random() * 8,
          duration: Math.random() * 6 + 4,
          opacity: Math.random() * 0.6 + 0.4,
        })
      }
      setEmbers(newEmbers)
    }

    generateEmbers()
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
      {embers.map((ember) => (
        <div
          key={ember.id}
          className="absolute rounded-full"
          style={{
            left: `${ember.x}%`,
            bottom: '-10px',
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            background: `radial-gradient(circle, rgba(255, 150, 50, ${ember.opacity}) 0%, rgba(255, 100, 30, ${ember.opacity * 0.5}) 50%, transparent 100%)`,
            boxShadow: `0 0 ${ember.size * 2}px rgba(255, 120, 40, ${ember.opacity * 0.5})`,
            animation: `ember-rise ${ember.duration}s ease-out infinite`,
            animationDelay: `${ember.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
