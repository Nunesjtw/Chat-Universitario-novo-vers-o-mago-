"use client"

export function FogEffect() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Base fog layers */}
      <div
        className="absolute inset-0 animate-fog"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 80%, rgba(30, 25, 20, 0.8) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 80% 90%, rgba(40, 30, 25, 0.6) 0%, transparent 50%)
          `,
        }}
      />
      
      {/* Moving fog layer 1 */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 100% 60% at 30% 100%, rgba(50, 40, 30, 0.4) 0%, transparent 70%)
          `,
          animation: 'fog-drift 20s ease-in-out infinite',
        }}
      />
      
      {/* Moving fog layer 2 */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 120% 50% at 70% 95%, rgba(35, 28, 22, 0.5) 0%, transparent 60%)
          `,
          animation: 'fog-drift 25s ease-in-out infinite reverse',
        }}
      />

      {/* Top vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(180deg, rgba(15, 12, 10, 0.8) 0%, transparent 30%),
            linear-gradient(0deg, rgba(15, 12, 10, 0.6) 0%, transparent 20%)
          `,
        }}
      />

      {/* Side vignettes */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(90deg, rgba(15, 12, 10, 0.6) 0%, transparent 15%),
            linear-gradient(270deg, rgba(15, 12, 10, 0.6) 0%, transparent 15%)
          `,
        }}
      />
    </div>
  )
}
