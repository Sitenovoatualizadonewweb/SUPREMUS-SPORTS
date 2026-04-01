import { Trophy, Target, Globe, Radio, Medal, DollarSign } from 'lucide-react';

export default function Ecosystem() {
  const ecosystemItems = [
    {
      icon: Trophy,
      title: 'Esportes Olímpicos Indoor',
      description: 'Infraestrutura de padrão internacional para modalidades olímpicas indoor com tecnologia de ponta.',
    },
    {
      icon: Target,
      title: 'Snooker Internacional',
      description: 'Campeonatos profissionais 52 semanas por ano com transmissão global e prêmios milionários.',
    },
    {
      icon: Globe,
      title: 'Ligas Proprietárias',
      description: 'Ligas esportivas exclusivas com modelos de monetização disruptivos e direitos proprietários.',
    },
    {
      icon: Radio,
      title: 'Direitos Globais de Mídia',
      description: 'Distribuição internacional de conteúdo com parcerias estratégicas em mais de 180 países.',
    },
    {
      icon: Medal,
      title: 'Tênis Multi-Categoria',
      description: 'Torneios desde Sub-17 até Masters com infraestrutura premium e calendário internacional.',
    },
    {
      icon: DollarSign,
      title: 'Monetização Internacional',
      description: 'Múltiplos canais de receita, ticketing, mídia, patrocínio, licensing e merchandising.',
    },
  ];

  return (
    <section id="ecossistema" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-[#0B0B0F] mb-6 tracking-wide">
            Ecossistema Global Integrado
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            Uma arquitetura de negócios que combina entretenimento esportivo de elite
            com infraestrutura comercial de classe mundial.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ecosystemItems.map((item, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-[0_15px_50px_rgba(198,167,94,0.2)] hover:border-[#C6A75E]/30 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="bg-gradient-to-br from-[#C6A75E] to-[#d4b76e] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="text-[#0B0B0F]" size={32} />
              </div>
              <h3 className="font-space text-xl font-semibold text-[#0B0B0F] mb-4">
                {item.title}
              </h3>
              <p className="font-inter text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
