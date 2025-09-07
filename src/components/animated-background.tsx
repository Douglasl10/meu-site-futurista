"use client"

export function AnimatedBackground() {
    return (
        <div className="fixed inset-0 -z -z-10 overflow-hidden">
            <div className="absolute inset-0 animate-gradient" />

            <div className="absolute inset-0">
                {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="absolute w-2 h-2 bg-primary/30 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 6}s`,
                            animationDuration: `${Math.random() * 4}s`,
                        }}
                    />
                ))}
            </div>

            <div className="absolute inset-0 opacity-10">
                {Array.from({length: 10}).map((_, i) => (
                    <div
                    key={i}
                    className="absolute text-xs font-mono text-primary animate-matrix"
                    style={{
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 3}s`,
                    }}
                    >
                        {Array.from({length: 20}).map((_, j) => (
                            <div key={j}>{Math.random() > 0.5 ? '1' : '0'}</div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    )
}
