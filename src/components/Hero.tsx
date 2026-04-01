export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source
          src="https://res.cloudinary.com/dwd8ckcow/video/upload/v1772577208/Camera_moving_forward_drone_dd552d0ed9_p6hall.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center pt-40 md:pt-0">
        <h1 className="font-orbitron text-3xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-wide leading-tight">
          SUPREMUSPORTS AAA+
        </h1>
        <p className="font-space text-xl md:text-3xl lg:text-4xl text-white mb-4 max-w-4xl leading-relaxed">
          O Ecossistema Que Redefine Luxo,
        </p>
        <p className="font-space text-xl md:text-3xl lg:text-4xl text-white mb-12 max-w-4xl leading-relaxed">
          Entretenimento e Negócios
        </p>
        <p className="font-inter text-lg md:text-xl text-gray-300 mb-16 max-w-2xl">
          Para aqueles que exigem mais do que exclusividade, exigem grandeza.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 mb-32 md:mb-0">
          <a
            href="https://wa.me/5581986891496?text=Ol%C3%A1%2C%20gostaria%20de%20receber%20a%20apresenta%C3%A7%C3%A3o%20institucional%20do%20SUPREMUSPORTS%20AAA%2B"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C6A75E] text-[#0B0B0F] px-10 py-4 rounded-full font-inter font-semibold text-lg hover:bg-[#d4b76e] transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,167,94,0.5)] hover:scale-105 text-center"
          >
            Apresentação Institucional
          </a>
          <a
            href="https://wa.me/5581986891496?text=Ol%C3%A1%2C%20sou%20investidor%20e%20gostaria%20de%20conhecer%20as%20oportunidades%20no%20SUPREMUSPORTS%20AAA%2B"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border-2 border-[#C6A75E] text-white px-10 py-4 rounded-full font-inter font-semibold text-lg hover:bg-[#C6A75E]/10 transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,167,94,0.3)] hover:scale-105 text-center"
          >
            Falar com Investidores
          </a>
        </div>
      </div>

      <div className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
