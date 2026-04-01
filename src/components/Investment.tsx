import { TrendingUp, DollarSign, BarChart3, PieChart } from 'lucide-react';

export default function Investment() {
  return (
    <section id="investimento" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-[#0B0B0F] mb-6 tracking-wide">
            Uma Oportunidade Bilionária Estruturada
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            Retornos exponenciais sustentados por fundamentos econômicos sólidos
            e modelo de negócios comprovadamente escalável.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-br from-[#C6A75E] to-[#d4b76e] p-12 rounded-3xl shadow-2xl text-center">
            <DollarSign className="text-[#0B0B0F] mx-auto mb-6" size={48} />
            <h3 className="font-inter text-lg text-[#0B0B0F]/80 mb-3 font-medium">
              Investimento Total
            </h3>
            <p className="font-orbitron text-5xl md:text-6xl font-bold text-[#0B0B0F]">
              US$ 15B
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#0B0B0F] to-[#1C1C22] p-12 rounded-3xl shadow-2xl text-center">
            <TrendingUp className="text-[#C6A75E] mx-auto mb-6" size={48} />
            <h3 className="font-inter text-lg text-gray-400 mb-3 font-medium">
              Receita Ano 1
            </h3>
            <p className="font-orbitron text-5xl md:text-6xl font-bold text-[#C6A75E]">
              US$ 280,8B
            </p>
          </div>
        </div>

        <div className="bg-gray-50 p-12 rounded-3xl shadow-xl mb-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start">
                <BarChart3 className="text-[#C6A75E] mr-4 mt-1" size={32} />
                <div>
                  <h4 className="font-space text-xl font-semibold text-[#0B0B0F] mb-2">
                    Lucro Líquido Projetado
                  </h4>
                  <p className="font-orbitron text-4xl font-bold text-[#C6A75E]">
                    US$ 196,56B
                  </p>
                  <p className="font-inter text-gray-600 mt-2">
                    Margem líquida de 70% sobre receita bruta
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start">
                <PieChart className="text-[#C6A75E] mr-4 mt-1" size={32} />
                <div>
                  <h4 className="font-space text-xl font-semibold text-[#0B0B0F] mb-2">
                    Despesas Operacionais
                  </h4>
                  <p className="font-orbitron text-4xl font-bold text-[#C6A75E]">
                    30%
                  </p>
                  <p className="font-inter text-gray-600 mt-2">
                    Eficiência operacional através de automação e escala
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#0B0B0F] to-[#1C1C22] p-12 rounded-3xl text-center">
          <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-white mb-6">
            Estrutura de Retorno Diferenciada
          </h3>
          <p className="font-inter text-lg text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Múltiplos canais de receita recorrente garantem previsibilidade e crescimento sustentável.
            Um modelo de negócios que combina resiliência com crescimento exponencial.
          </p>
          <a
            href="https://wa.me/5581986891496?text=Ol%C3%A1%2C%20gostaria%20de%20receber%20o%20memorando%20confidencial%20do%20SUPREMUSPORTS%20AAA%2B"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#C6A75E] text-[#0B0B0F] px-12 py-5 rounded-full font-inter font-semibold text-lg hover:bg-[#d4b76e] transition-all duration-300 hover:shadow-[0_0_40px_rgba(198,167,94,0.5)] hover:scale-105"
          >
            Receber Memorando Confidencial
          </a>
        </div>
      </div>
    </section>
  );
}
