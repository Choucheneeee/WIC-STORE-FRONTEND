import React from 'react'

type RevealProps = {
  children: React.ReactNode
  delay?: number
}

const Reveal: React.FC<RevealProps> = ({ children }) => <>{children}</>

const STATS = [
  { value: '12K', label: 'cups brewed' },
  { value: '7K', label: 'happy customers' },
  { value: '24/7', label: 'support hours' },
  { value: '100%', label: 'organic beans' },
]

function page() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <Reveal key={s.value} delay={i * 0.15}>
              <div className="text-center group">
                <div className="font-display text-5xl font-black text-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
                  {s.value}
                </div>
                <div className="font-mono-custom text-xs tracking-widest uppercase text-amber-700/60">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

  )
}

export default page