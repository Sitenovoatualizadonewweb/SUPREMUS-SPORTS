import { ArrowRight } from 'lucide-react';

export default function Concept() {
  return (
    <section className="py-8 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-[#0B0B0F] mb-4 leading-tight">
              Não é só um shopping. Não é uma incorporadora.
            </h2>
            <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-[#C6A75E] mb-8 leading-tight">
              É uma Plataforma de Negócios Global.
            </h3>

            <div className="space-y-4 mb-8">
              <p className="font-inter text-base md:text-lg text-gray-700 leading-relaxed">
                A <span className="font-semibold text-[#0B0B0F]">SUPREMUSPORTS</span> opera sob a{' '}
                <span className="font-semibold text-[#C6A75E]">Tese de Plataforma de Werner</span>,
                modelo econômico que integra múltiplos verticais de negócios em ecossistema autossustentável.
              </p>
              <p className="font-inter text-base md:text-lg text-gray-700 leading-relaxed">
                Diferente de modelos tradicionais, gera valor exponencial através da{' '}
                <span className="font-semibold text-[#0B0B0F]">sinergia entre entretenimento, infraestrutura e operações comerciais</span>.
              </p>
              <p className="font-inter text-base md:text-lg text-gray-700 leading-relaxed">
                O resultado: um sistema que{' '}
                <span className="font-semibold text-[#C6A75E]">multiplica valor através de efeitos de rede</span>,
                criando barreiras de entrada intransponíveis.
              </p>
            </div>

            <button className="group bg-[#C6A75E] text-[#0B0B0F] px-10 py-4 rounded-full font-inter font-semibold text-base hover:bg-[#d4b76e] transition-all duration-300 hover:shadow-[0_0_40px_rgba(198,167,94,0.5)] hover:scale-105 inline-flex items-center">
              Explorar o Ecossistema
              <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={18} />
            </button>
          </div>

          <div className="flex justify-center items-center">
            <img
              src="https://i.ibb.co/XrRCtSH1/Imagem-sess-o-3.webp"
              alt="Plataforma de Negócios Global"
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
