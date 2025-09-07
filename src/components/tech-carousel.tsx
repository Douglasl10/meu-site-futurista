"use client"

import { useEffect, useState } from "react"
import { FaJava, FaNodeJs, FaPython, FaReact } from "react-icons/fa"
import { RiNextjsLine, RiTailwindCssFill } from "react-icons/ri"
import { SiTypescript } from "react-icons/si"
import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { DiJavascript } from "react-icons/di"

const technologies = [
    {
    name: "React",
    description: "Biblioteca JavaScript para construir interfaces de usuário",
    icon: <FaReact />,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "JavaScript",
    description: "Linguagem de programação de alto nível",
    icon: <DiJavascript />,
    color: "from-yellow-500 to-yellow-700",
  },
  {
    name: "Next.js",
    description: "Framework React para produção com renderização híbrida",
    icon: <RiNextjsLine />,
    color: "from-gray-700 to-gray-900",
  },
  {
    name: "TypeScript",
    description: "JavaScript com tipagem estática para maior segurança",
    icon: <SiTypescript />,
    color: "from-blue-600 to-blue-800",
  },
  {
    name: "Tailwind CSS",
    description: "Framework CSS utilitário para estilização rápida",
    icon: <RiTailwindCssFill />,
    color: "from-teal-400 to-blue-500",
  },
  {
    name: "Node.js",
    description: "Runtime JavaScript para desenvolvimento backend",
    icon: <FaNodeJs />,
    color: "from-green-500 to-green-700",
  },
  {
    name: "Python",
    description: "Linguagem versátil para IA, web e automação",
    icon: <FaPython />,
    color: "from-yellow-400 to-blue-500",
  },
  {
    name: "Java",
    description: "Usada principalmente para desenvolvimento backend",
    icon: <FaJava />,
    color: "from-white-500 to-red-700",
  }
]

export function TechCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % technologies.length)
        }, 4000)

        return () => clearInterval(timer)
    }, [])

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % technologies.length)
    }

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + technologies.length) % technologies.length)
    }

    return (
        <div className="relative w-full max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8 animate-neon-pulse text-primary">
                {"Tecnologias do Mercado"}
            </h2>

            <div className="relative overflow-hidden rounded-xl">
                <div className="flex transition-transform durantion-500 ease-in-out"
                style={{transform: `translateX(-${currentIndex * 100}%)`}}
                >
                    {technologies.map((tech, index) => (
                        <div key={tech.name}
                        className="w-full flex-shrink-0">
                            <Card className="mx-4 bg-card/80 backdrop-blur-sm border-primary/30 animate-glow">
                                <CardContent className="p-8 text-center">
                                    <div className={`text-6xl mb-4 bg-gradient-to-r ${tech.color}
                                    bg-clip-text text-transparent`}>
                                        {tech.name}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4 text-card-foreground">
                                        {tech.name}
                                    </h3>
                                    <p className="text-muted-foreground text-lg leading-relaxed">
                                        {tech.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>

            <Button variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-primary/20 border-primary/50 hover:bg-primary/40 cursor-pointer"
            onClick={prevSlide}>
                <ChevronLeftIcon className="h-4 w-4"/>
            </Button>

            <Button variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-primary/20 border-primary/50 hover:bg-primary/40 cursor-pointer"
            onClick={nextSlide}>
                <ChevronRightIcon className="h-4 w-4"/>
            </Button>

            <div className="flex justify-center mt-6 space-x-6">
                 {technologies.map((_, index) => (
                    <button 
                    key={index}
                    className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? "bg-primary animate-glow" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}
                    onClick={() => setCurrentIndex(index)}
                    />
                 ))}   
            </div>
        </div>
    )
}
