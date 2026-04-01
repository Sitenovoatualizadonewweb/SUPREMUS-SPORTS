export default function Impact() {
  const impactMetrics = [
    { number: '324 Milhões', label: 'Usuários por Ano', sublabel: 'Tráfego Anual Projetado' },
    { number: '90 Eventos', label: 'Simultâneos por Dia', sublabel: 'Operação Contínua' },
    { number: 'Raio 500km', label: 'Impacto Regional', sublabel: 'Zona de Influência' },
    { number: '2,2 Milhões', label: 'Empregos', sublabel: 'Diretos e Indiretos' },
    { number: 'US$ 10B', label: 'Circulação Salarial', sublabel: 'Impacto Econômico Anual' },
    { number: 'US$ 5,8B', label: 'Arrecadação Fiscal', sublabel: 'Contribuição Tributária' },
  ];

  return (
    <section id="impacto" className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-[#0B0B0F] mb-6 tracking-wide">
            Escala e Impacto
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            Números que redefinem o conceito de magnitude no entretenimento global.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {impactMetrics.map((metric, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 hover:shadow-[0_20px_60px_rgba(198,167,94,0.2)] hover:border-[#C6A75E]/30 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-center">
                <h3 className="font-orbitron text-xl md:text-5xl font-bold text-[#C6A75E] mb-3">
                  {metric.number}
                </h3>
                <p className="font-space text-xl font-semibold text-[#0B0B0F] mb-2">
                  {metric.label}
                </p>
                <p className="font-inter text-sm text-gray-600">
                  {metric.sublabel}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-br from-[#0B0B0F] to-[#1C1C22] p-12 rounded-3xl text-center">
          <p className="font-inter text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            "Um ecossistema que não apenas participa da economia global,{' '}
            <span className="text-[#C6A75E] font-semibold">ele a redefine</span>."
          </p>
        </div>
      </div>
    </section>
  );
}
