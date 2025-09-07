import { AnimatedBackground } from "@/components/animated-background";
import { TechCards } from "@/components/tech-cards";
import { TechCarousel } from "@/components/tech-carousel";


export default function Home() {
  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />

      <header className="relative z-10 text-center py-20">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-neon-pulse text-primary drop-shadow-[0_0_20px_theme(colors.primary)] 
        [text-shadow:0_0_10px_theme(colors.primary),0_0_20px_theme(colors.secondary),0_0_30px_theme(colors.primary)]">
          {"TECH FUTURE"}
        </h1>
        <p className="text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed text-white">
          {"Explore o futuro da tecnologia com as mais avançadas ferramentas e inovações do mercado"}
        </p>
      </header>

      <section className="relaxed z-10 py-20 px-4">
        <TechCarousel />
      </section>

      <section className="relaxed z-10 py-20 px-4">
        <TechCards />
      </section>

      <footer className="relative z-10 text-center py-12 border-t border-primary/30">
        <p className="text-muted-foreground">
          {"© 2025 Tech Future. Todos os direitos reservados."}
        </p>
      </footer>
    </main>
  )
}