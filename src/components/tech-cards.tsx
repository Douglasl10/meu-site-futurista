"use client"

import { Code, Lightbulb, Rocket, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"


const tips = [
    {
        title: "Dica de Performance",
        content: "Use React.memo() para evitar re-renderizações desnecessárias em componentes que recebem as mesmas props.",
        icon: Zap,
        color: "text-yellow-400",
    },
    {
        title: "Curiosidade sobre IA",
        content: "O GPT-3 tem 175 bilhões de parâmetros, mas o cérebro humano tem cerca de 86 bilhões de neurônios!",
        icon: Lightbulb,
        color: "text-blue-400",
    },
    {
        title: "Clean Code",
        content:
            'Funções devem fazer apenas uma coisa e fazê-la bem. Se você precisa usar "e" para descrever uma função, ela provavelmente faz demais.',
        icon: Code,
        color: "text-green-400",
    },
    {
        title: "Tendência 2025",
        content:
            "Edge Computing está revolucionando a web. Aplicações rodando mais próximas do usuário significam menor latência e melhor experiência.",
        icon: Rocket,
        color: "text-purple-400",
    },
]

export function TechCards() {
    return (
        <div className="w-full max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 animate-neon-pulse text-primary">
                {"Dicas & Curiosidades Tech"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tips.map((tip, index) => {
                    const IconComponent = tip.icon

                    return (
                        <Card
                            key={tip.title}
                            className="bg-card/60 backdrop-blur-sm border-primary/30 hover:border-primary/60
                        transition-all duration-300 animate-float hover:animate-glow group"
                            style={{ animationDelay: `${index * 0.2}s` }}
                        >
                            <CardHeader className="pb-3">
                                <div className="flex items-center space-x-3">
                                    <div className={
                                        `p-2 rounded-lg bg-primary/20 ${tip.color} group-hover:scale-110
                                        transition-transform`}>
                                        <IconComponent className="w-6 h-6" />
                                    </div>
                                    <CardTitle className="text-xl text-card-foreground">
                                        {tip.title}
                                    </CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">
                                    {tip.content}
                                </p>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}