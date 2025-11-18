import {
  Sparkles,
  Palette,
  TrendingUp,
  Zap,
  Image,
  ArrowRight,
  Rocket,
  Users,
  Grid3x3,
} from "lucide-react";
import Header from "@/components/Header";
import TestTool from "@/components/TestTool";
import PackCard from "@/components/PackCard";

export default function Index() {
  const packs = [
    {
      title: "Creación de Logos",
      description:
        "Diseña logos profesionales para empresas y emprendedores que necesitan identidad visual de calidad.",
      icon: <Palette className="w-8 h-8" />,
      gradient: "bg-gradient-to-r from-pink-500 to-rose-500",
    },
    {
      title: "Marketing Digital",
      description:
        "Domina las estrategias de marketing que hacen crecer negocios en el mundo digital actual.",
      icon: <TrendingUp className="w-8 h-8" />,
      gradient: "bg-gradient-to-r from-blue-500 to-cyan-500",
    },
    {
      title: "Automatización con IA",
      description:
        "Utiliza IA para automatizar procesos y ofrecer soluciones de alto valor a empresas.",
      icon: <Zap className="w-8 h-8" />,
      gradient: "bg-gradient-to-r from-purple-500 to-indigo-500",
    },
    {
      title: "Edición Profesional de Imágenes",
      description:
        "Edita imágenes con herramientas profesionales para crear contenido visual de impacto.",
      icon: <Image className="w-8 h-8" />,
      gradient: "bg-gradient-to-r from-orange-500 to-amber-500",
    },
  ];

  return (
    <div className="w-full overflow-hidden">
      <Header />

      {/* Hero Section with Futuristic Design */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden pt-32">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Gradient orbs */}
          <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-gradient-to-br from-primary/30 to-transparent blur-3xl animate-float" />
          <div className="absolute top-40 right-20 w-96 h-96 rounded-full bg-gradient-to-bl from-secondary/25 to-transparent blur-3xl animate-float" style={{ animationDelay: "2s" }} />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-xl" />
          
          {/* Animated grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.05)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse-tech" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Top Badge with Animation */}
          <div
            className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/40 mb-8 backdrop-blur-sm group cursor-pointer hover:border-primary/60 transition-all animate-fade-in-down"
          >
            <div className="relative flex items-center justify-center w-5 h-5">
              <Sparkles className="w-5 h-5 text-primary absolute animate-pulse-tech" />
              <div className="w-5 h-5 border border-primary/50 rounded-full animate-rotate-slow" />
            </div>
            <span className="text-sm font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Powered by AI
            </span>
          </div>

          {/* Main Headline with Staggered Animation */}
          <h1 className="text-6xl md:text-8xl font-black text-foreground mb-8 leading-tight">
            <span
              className="block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-fade-in-up"
              style={{ backgroundSize: "200% 100%" }}
            >
              Domina
            </span>
            <span
              className="block text-white animate-fade-in-up"
              style={{ animationDelay: "100ms" }}
            >
              Habilidades Digitales
            </span>
            <span
              className="block bg-gradient-to-r from-secondary via-primary to-secondary bg-clip-text text-transparent animate-fade-in-up"
              style={{ animationDelay: "200ms", backgroundSize: "200% 100%" }}
            >
              Rentables
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 animate-fade-in-up leading-relaxed"
            style={{ animationDelay: "300ms" }}
          >
            AUREN es tu <span className="text-primary font-bold">IA personalizada</span> que te guía hacia una carrera digital rentable. <span className="text-secondary font-bold">Sin experiencia previa.</span> Resultados desde el día 1.
          </p>

          {/* CTA Buttons with Glow */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <button className="group relative px-10 py-4 rounded-lg font-bold text-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-90 group-hover:opacity-100 group-hover:shadow-2xl group-hover:shadow-primary/50 transition-all duration-300 blur-sm group-hover:blur-md" />
              <div className="relative flex items-center justify-center gap-2 text-background">
                <Sparkles className="w-5 h-5 group-hover:animate-spin" />
                Descubre tu habilidad ideal
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </div>
            </button>
            <button className="group relative px-10 py-4 rounded-lg font-bold text-lg border-2 border-primary/50 text-primary hover:border-primary hover:bg-primary/10 transition-all">
              Explorar todos
            </button>
          </div>

          {/* Stats with animated counters */}
          <div
            className="grid grid-cols-3 gap-4 md:gap-8 mt-16 pt-12 border-t border-primary/20 animate-fade-in-up"
            style={{ animationDelay: "500ms" }}
          >
            {[
              { value: "4", label: "Habilidades", icon: "⚡" },
              { value: "24h", label: "Para monetizar", icon: "🚀" },
              { value: "∞", label: "Ingresos posibles", icon: "💰" },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className="group relative p-4 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all hover:border-primary/50"
                style={{
                  animation: `fade-in-up 0.7s ease-out ${500 + idx * 100}ms both`,
                }}
              >
                <div className="text-3xl mb-2 group-hover:animate-bounce">{stat.icon}</div>
                <p className="text-3xl md:text-4xl font-bold text-primary mb-1 group-hover:animate-pulse-tech">
                  {stat.value}
                </p>
                <p className="text-sm text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Test Tool Section */}
      <TestTool />

      {/* Packs Section with Grid Layout */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-secondary/5 pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto z-10">
          {/* Section Header */}
          <div
            className="text-center mb-20 animate-fade-in-up"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
              <Grid3x3 className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary uppercase tracking-wider">
                Nuestro Catálogo
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-foreground mb-6">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                4 Caminos
              </span>
              <br />
              <span className="text-white">Hacia tu Libertad Financiera</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Cada pack es un sistema completo con videos, PDF guía y landing personalizada para monetizar desde el primer día
            </p>
          </div>

          {/* Packs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {packs.map((pack, idx) => (
              <PackCard
                key={pack.title}
                title={pack.title}
                description={pack.description}
                icon={pack.icon}
                features={[
                  "Videos explicativos",
                  "PDF con pasos inmediatos",
                  "Landing page personalizada",
                ]}
                gradient={pack.gradient}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Features with Cyberpunk Style */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(-45deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        <div className="relative max-w-6xl mx-auto z-10">
          <div
            className="text-center mb-16 animate-fade-in-up"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse-tech">
                Próximas Expansiones
              </span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              El ecosistema AUREN continúa creciendo con nuevas herramientas diseñadas para amplificar tus resultados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* AUREN PRIME */}
            <div
              className="relative group animate-fade-in-left"
              style={{ animationDelay: "200ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-primary/0 to-secondary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 border-2 border-gradient-to-br from-primary/50 to-secondary/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" style={{
                backgroundImage: 'linear-gradient(135deg, rgba(168,85,247,0.1) 0%, rgba(34,211,238,0.05) 100%)'
              }} />
              
              <div className="relative bg-gradient-to-br from-background to-primary/5 border border-primary/20 rounded-2xl p-8 group-hover:border-primary/50 transition-all hover:-translate-y-2">
                <div className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 items-center justify-center mb-6 group-hover:from-primary/50 group-hover:to-secondary/50 transition-all">
                  <Users className="w-7 h-7 text-primary animate-pulse-tech" />
                </div>
                
                <h3 className="text-3xl font-black text-foreground mb-3">
                  AUREN <span className="text-primary">PRIME</span>
                </h3>
                
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  Suscripción mensual con asesoramiento profesional 1-1, acceso a oportunidades internas exclusivas y comunidad privada de emprendedores digitales
                </p>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/20 border border-primary/40">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse-tech" />
                  <span className="text-sm font-bold text-primary">Muy pronto</span>
                </div>
              </div>
            </div>

            {/* AUREN PARTNERS */}
            <div
              className="relative group animate-fade-in-right"
              style={{ animationDelay: "300ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 via-secondary/0 to-primary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 border-2 border-gradient-to-br from-secondary/50 to-primary/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" style={{
                backgroundImage: 'linear-gradient(135deg, rgba(34,211,238,0.1) 0%, rgba(168,85,247,0.05) 100%)'
              }} />
              
              <div className="relative bg-gradient-to-br from-background to-secondary/5 border border-secondary/20 rounded-2xl p-8 group-hover:border-secondary/50 transition-all hover:-translate-y-2">
                <div className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-secondary/30 to-primary/30 items-center justify-center mb-6 group-hover:from-secondary/50 group-hover:to-primary/50 transition-all">
                  <Rocket className="w-7 h-7 text-secondary animate-pulse-tech" />
                </div>
                
                <h3 className="text-3xl font-black text-foreground mb-3">
                  AUREN <span className="text-secondary">PARTNERS</span>
                </h3>
                
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  Sistema de afiliados de alto rendimiento donde ganas comisiones por cada usuario que refierases a nuestros packs y servicios premium
                </p>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/20 border border-secondary/40">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse-tech" />
                  <span className="text-sm font-bold text-secondary">Muy pronto</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section with Gradient */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 blur-3xl" />
        <div className="absolute inset-0 border-y border-primary/30" />
        
        <div className="relative max-w-3xl mx-auto text-center z-10 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Transforma tu vida
            </span>
            <br />
            hoy mismo
          </h2>
          
          <p className="text-lg text-foreground/80 mb-10 max-w-xl mx-auto leading-relaxed">
            AUREN es el único sistema que te muestra exactamente cuál es tu habilidad digital más rentable en 3 simples pasos
          </p>
          
          <button className="group relative px-12 py-5 rounded-lg font-bold text-lg overflow-hidden inline-flex items-center gap-3 hover:scale-105 transition-transform">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-90 group-hover:opacity-100 group-hover:shadow-2xl group-hover:shadow-primary/60 transition-all" />
            <div className="relative text-background flex items-center gap-3">
              <Zap className="w-6 h-6 animate-pulse-tech" />
              Acceso Gratuito Ahora
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </div>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-background/50 border-t border-primary/20 py-12 px-4">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        <div className="relative max-w-6xl mx-auto z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-primary/20">
            <div>
              <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                AUREN
              </h4>
              <p className="text-sm text-foreground/60">Tu guía en habilidades digitales rentables</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Producto</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-primary transition-colors">Packs</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Test Gratis</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Recursos</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Comunidad</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Soporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-primary transition-colors">Términos</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contacto</a></li>
              </ul>
            </div>
          </div>
          
          <div className="text-center text-sm text-foreground/50">
            <p>© 2024 AUREN - Powered by AI. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
