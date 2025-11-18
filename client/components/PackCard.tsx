import { CheckCircle, Play, FileText, Zap, ArrowRight } from "lucide-react";

interface PackCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  gradient: string;
  index: number;
}

export default function PackCard({
  title,
  description,
  icon,
  features,
  gradient,
  index,
}: PackCardProps) {
  return (
    <div
      className="group h-full animate-fade-in-up"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="relative h-full rounded-2xl overflow-hidden border border-primary/30 hover:border-primary/60 transition-all shadow-2xl hover:shadow-primary/30 bg-gradient-to-br from-background via-primary/5 to-background/50 hover:-translate-y-4">
        {/* Animated background glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/10 blur-xl" />
        </div>

        {/* Gradient top bar */}
        <div className={`h-1 ${gradient} animate-shimmer`} />

        {/* Content */}
        <div className="relative p-8 flex flex-col h-full">
          {/* Icon Container */}
          <div className="mb-8 inline-flex w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 items-center justify-center group-hover:from-primary/40 group-hover:to-secondary/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 animate-bounce-slow">
            <div className="text-primary text-2xl animate-pulse-tech">{icon}</div>
          </div>

          {/* Title */}
          <h3 className="text-2xl font-black text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="text-foreground/70 text-sm mb-8 line-clamp-3 leading-relaxed">
            {description}
          </p>

          {/* Features Section */}
          <div className="space-y-4 mb-8 flex-grow">
            <h4 className="text-xs font-black text-primary uppercase tracking-wider opacity-75">
              Incluye:
            </h4>

            <div className="space-y-4">
              {/* Videos */}
              <div className="flex gap-3 items-start group/feature animate-fade-in-up" style={{ animationDelay: "100ms" }}>
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center group-hover/feature:bg-primary/40 transition-colors">
                    <Play className="w-3 h-3 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm text-foreground group-hover/feature:text-primary transition-colors">
                    Videos explicativos
                  </p>
                  <p className="text-xs text-foreground/60">Paso a paso detallado</p>
                </div>
              </div>

              {/* PDF */}
              <div className="flex gap-3 items-start group/feature animate-fade-in-up" style={{ animationDelay: "150ms" }}>
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center group-hover/feature:bg-secondary/40 transition-colors">
                    <FileText className="w-3 h-3 text-secondary" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm text-foreground group-hover/feature:text-secondary transition-colors">
                    PDF con pasos inmediatos
                  </p>
                  <p className="text-xs text-foreground/60">Comienza desde el día 1</p>
                </div>
              </div>

              {/* Landing Page */}
              <div className="flex gap-3 items-start group/feature animate-fade-in-up" style={{ animationDelay: "200ms" }}>
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center group-hover/feature:bg-primary/40 transition-colors">
                    <Zap className="w-3 h-3 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm text-foreground group-hover/feature:text-primary transition-colors">
                    Landing page personalizada
                  </p>
                  <p className="text-xs text-foreground/60">Lista para vender</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button className="group/btn w-full relative py-3 px-4 rounded-lg font-black overflow-hidden text-sm text-background transition-all hover:scale-105 active:scale-95">
            <div className={`absolute inset-0 ${gradient} opacity-90 group-hover/btn:opacity-100 transition-opacity`} />
            <div className="relative flex items-center justify-center gap-2 group-hover/btn:gap-3 transition-all">
              <span>Acceder al pack</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>

        {/* Border glow effect on hover */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none group-hover:shadow-2xl group-hover:shadow-primary/20 transition-shadow" />
      </div>
    </div>
  );
}
