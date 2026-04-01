import { Shield, Award, Globe as Globe2, Zap } from 'lucide-react';

export default function Validation() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-[#0B0B0F] mb-6 tracking-wide">
            Validação Estratégica
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            Fundamentos que sustentam a excelência e garantem execução impecável.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="flex items-start space-x-6">
            <div className="bg-[#C6A75E]/10 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Shield className="text-[#C6A75E]" size={32} />
            </div>
            <div>
              <h3 className="font-space text-2xl font-semibold text-[#0B0B0F] mb-4">
                Estrutura Jurídica Sólida
              </h3>
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                Operação sob jurisdição neutra com governança corporativa de padrão internacional.
                Estrutura legal blindada e compliance total com regulamentações globais.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <div className="bg-[#C6A75E]/10 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Award className="text-[#C6A75E]" size={32} />
            </div>
            <div>
              <h3 className="font-space text-2xl font-semibold text-[#0B0B0F] mb-4">
                Modelo Proprietário Disruptivo
              </h3>
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                A Tese de Plataforma de Werner estabelece barreiras de entrada intransponíveis
                através de propriedade intelectual e efeitos de rede exponenciais.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <div className="bg-[#C6A75E]/10 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Globe2 className="text-[#C6A75E]" size={32} />
            </div>
            <div>
              <h3 className="font-space text-2xl font-semibold text-[#0B0B0F] mb-4">
                Alcance Global Comprovado
              </h3>
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                Parcerias estratégicas em mais de 180 países, infraestrutura de mídia internacional
                e capacidade de distribuição sem precedentes no mercado.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <div className="bg-[#C6A75E]/10 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Zap className="text-[#C6A75E]" size={32} />
            </div>
            <div>
              <h3 className="font-space text-2xl font-semibold text-[#0B0B0F] mb-4">
                Execução de Classe Mundial
              </h3>
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                Time executivo com histórico comprovado em megaprojetos internacionais.
                Metodologia de execução baseada em padrões AAA+ globais.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#0B0B0F] to-[#1C1C22] p-12 md:p-16 rounded-3xl text-center mb-16">
          <blockquote className="font-inter text-2xl md:text-3xl text-gray-200 leading-relaxed max-w-4xl mx-auto mb-6">
            "Não construímos apenas infraestrutura.{' '}
            <span className="text-[#C6A75E] font-semibold">
              Construímos o futuro do entretenimento global.
            </span>"
          </blockquote>
          <p className="font-space text-lg text-gray-400">
            Amauri Tomaz, CEO & Founder Partner Project
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#0B0B0F] to-[#1C1C22] p-12 rounded-3xl shadow-xl border border-[#C6A75E]/20">
          <h3 className="font-space text-xl md:text-2xl font-semibold text-white mb-6 text-center">
            Estrutura Corporativa
          </h3>
          <div className="space-y-3 text-gray-300 font-inter text-center max-w-2xl mx-auto">
            <p className="leading-relaxed text-lg">
              Registro da <span className="text-[#C6A75E] font-semibold">Bkny Holding Global S.A.</span>
            </p>
            <p className="leading-relaxed text-lg">
              <span className="text-[#C6A75E] font-semibold">Akny Bank Global S.A.</span>
            </p>
            <p className="leading-relaxed text-lg">
              Jurisdição neutra: <span className="text-[#C6A75E] font-semibold">Uruguai</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
