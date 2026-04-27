import { Star, ShieldCheck, Zap } from "lucide-react"

export function Hero({ heroCount, setHeroCount }) {

  return (
    <div className="absolute inset-0 z-20 flex flex-col justify-center px-4 sm:px-6 lg:px-16">
      <div className="max-w-2xl">

        {/* Trust badge */}
        <div
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20
                     text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-6"
          style={{ animation: "fadeUp 0.6s ease forwards", animationDelay: "0.1s", opacity: 0 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
          India's Most Trusted Home Service Platform
        </div>

        {/* Headline */}
        <h1
          className="text-white text-4xl sm:text-5xl lg:text-[64px] font-extrabold leading-[1.08] tracking-tight mb-4"
          style={{ animation: "fadeUp 0.6s ease forwards", animationDelay: "0.2s", opacity: 0 }}
        >
          Home Services,
          <br />
          <span className="text-rose-400">On Demand.</span>
        </h1>

        <p
          className="text-white/70 text-base sm:text-lg leading-relaxed mb-8 max-w-md"
          style={{ animation: "fadeUp 0.6s ease forwards", animationDelay: "0.35s", opacity: 0 }}
        >
          Book verified professionals for repairs, cleaning, salon &amp; more — right at your doorstep.
        </p>

        {/* Trust indicators */}
        <div
          className="flex items-center gap-5"
          style={{ animation: "fadeUp 0.6s ease forwards", animationDelay: "0.65s", opacity: 0 }}
        >
          {[
            { icon: <Star size={13} className="text-amber-400 fill-amber-400" />, text: "4.8 Rating" },
            { icon: <ShieldCheck size={13} className="text-emerald-400" />, text: "Verified Pros" },
            { icon: <Zap size={13} className="text-rose-400" />, text: "60 min Booking" },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-1.5 text-white/70 text-xs font-medium">
              {icon}
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Slide dots — bottom center */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2.5">
        {[0, 1, 2, 3].map((index) => (
          <button
            key={index}
            onClick={() => setHeroCount(index)}
            className={`transition-all duration-400 rounded-full ${heroCount === index
              ? "w-7 h-2.5 bg-rose-500 shadow-md shadow-rose-500/40"
              : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide counter — bottom right */}
      <div className="absolute bottom-8 right-6 sm:right-10 text-white/40 text-xs font-mono tabular-nums">
        0{heroCount + 1} / 04
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default Hero