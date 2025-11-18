import { Zap, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-background/95 via-background/80 to-transparent backdrop-blur-xl border-b border-border/30">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-1 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 blur-xl animate-pulse-tech" />
        <div className="absolute top-0 right-1/4 w-96 h-1 bg-gradient-to-r from-secondary/0 via-secondary/50 to-secondary/0 blur-xl animate-pulse-tech" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-75 group-hover:opacity-100 group-hover:blur-md transition-all animate-pulse-glow" />
              <div className="relative bg-background px-3 py-2 rounded-lg flex items-center space-x-2">
                <Zap className="w-6 h-6 text-primary animate-pulse-tech" />
                <span className="font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-xl">
                  AUREN
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { label: "Inicio", delay: "0ms" },
              { label: "Habilidades", delay: "100ms" },
              { label: "Packs", delay: "200ms" },
              { label: "Comunidad", delay: "300ms" },
            ].map((item) => (
              <a
                key={item.label}
                href="#"
                className="relative group text-foreground/80 hover:text-primary transition-colors font-medium text-sm"
                style={{ animation: `fade-in-down 0.7s ease-out ${item.delay}` }}
              >
                {item.label}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              style={{ animation: "fade-in-down 0.7s ease-out 400ms both" }}
              className="relative group px-6 py-2 font-semibold text-sm rounded-lg overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-75 group-hover:opacity-100 transition-opacity blur-sm" />
              <div className="relative bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:text-white transition-colors">
                Acceso Gratis
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative group p-2"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              {isOpen ? (
                <X className="w-6 h-6 text-primary" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2 animate-fade-in-down">
            {["Inicio", "Habilidades", "Packs", "Comunidad"].map((item, idx) => (
              <a
                key={item}
                href="#"
                className="block px-4 py-2 text-foreground/80 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                style={{ animation: `fade-in-up 0.5s ease-out ${idx * 50}ms` }}
              >
                {item}
              </a>
            ))}
            <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-background font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              Acceso Gratis
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
