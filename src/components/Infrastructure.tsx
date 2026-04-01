import { useState } from 'react';
import { Hotel, Dices, Waves, Building, GraduationCap, Briefcase, Plane, Home, Wheat, Activity, Package, PlaneTakeoff, Landmark, Sun, Play, X, Droplets, ShoppingBag, Flag } from 'lucide-react';

export default function Infrastructure() {
  const [playingVideoIndex, setPlayingVideoIndex] = useState<number | null>(null);

  const infrastructureItems = [
    { icon: Hotel, title: 'Hotel Resort & Club', metric: '6.862 Aptos', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590540/1_ttn99d.mp4', thumbnail: 'https://i.ibb.co/XMxGgjn/1-4.webp' },
    { icon: Dices, title: 'Cassino Vkny Club', metric: 'Premium Gaming', video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775005544/cassino_fvp5fe.mp4', thumbnail: 'https://i.ibb.co/yn2KNqMS/2-4.webp' },
    { icon: Waves, title: 'Mega Parque Aquático', metric: 'Classe Mundial', video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775010778/parque_correto_oofq6u.mp4', thumbnail: 'https://i.ibb.co/DD3ymGSL/3-5.webp' },
    { icon: Building, title: 'Centro Ultra Luxo', metric: 'AAA+ Retail', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590540/4_tleam5.mp4', thumbnail: 'https://i.ibb.co/d0P9ChN1/4-4.webp' },
    { icon: GraduationCap, title: 'Faculdade Global Fkny', metric: 'Ensino Superior', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590542/5_ntjiwf.mp4', thumbnail: 'https://i.ibb.co/DfHTgJ4T/5-3.webp' },
    { icon: Briefcase, title: 'Centro Executivo', metric: 'Convenções', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590542/6_fg3p2b.mp4', thumbnail: 'https://i.ibb.co/pBVyTdKk/6-2.webp' },
    { icon: Plane, title: 'Aeroporto SKNY', metric: 'Executivo', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590542/7_mbmtkr.mp4', thumbnail: 'https://i.ibb.co/Lzy9jy1w/7-1.webp' },
    { icon: Home, title: 'Condomínio A+', metric: 'Residencial', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590540/8_gixfrl.mp4', thumbnail: 'https://i.ibb.co/Sk26LYq/8-1.webp' },
    { icon: Wheat, title: 'Dkny Agroplat', metric: 'Agronegócio', video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775005544/agroplant_risdmo.mp4', thumbnail: 'https://i.ibb.co/VpNf4FbD/9-1.webp' },
    { icon: Activity, title: 'Hospital Regional', metric: 'Saúde AAA', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590542/10_zavkgd.mp4', thumbnail: 'https://i.ibb.co/4RskcHLC/10-1.webp' },
    { icon: Package, title: 'Centro Logístico', metric: 'Ceasinha', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590546/11_xzdqzi.mp4', thumbnail: 'https://i.ibb.co/qMj0Gbz3/11.webp' },
    { icon: PlaneTakeoff, title: 'TKNY Airlines', metric: 'Turismo', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590542/12_cxlqat.mp4', thumbnail: 'https://i.ibb.co/3YkrPPPj/12.webp' },
    { icon: Landmark, title: 'AKNY Bank Global', metric: 'Banking', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590543/13_hjigt1.mp4', thumbnail: 'https://i.ibb.co/HpLXtMmx/13.webp' },
    { icon: Sun, title: 'Fazenda Solar', metric: '500MW ESG', video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590544/14_g8mboe.mp4', thumbnail: 'https://i.ibb.co/MyM7W5rG/14.webp' },
    { icon: Droplets, title: 'Piscina Olímpica', metric: 'Padrão Olímpico', video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775005545/pscina_olimpica_yob5ol.mp4', thumbnail: 'https://i.ibb.co/MD19SVC3/capa-psicina.png' },
    { icon: ShoppingBag, title: 'Shopping Master Plan', metric: 'Ultra Luxo', video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775005548/shopping_m526a7.mp4', thumbnail: 'https://i.ibb.co/9mWcfQRt/capa-shopping.png' },
    { icon: Flag, title: 'Campo de Golfe', metric: 'Championship', video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775007409/campo_de_golfe_elglvz.mp4', thumbnail: 'https://i.ibb.co/wZDYqw84/capa-campo-de-golfe.png' },
  ];

  return (
    <section id="infraestrutura" className="py-16 md:py-20 bg-gradient-to-b from-[#0B0B0F] to-[#1C1C22]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-6 tracking-wide">
            Portfólio de Infraestrutura
          </h2>
          <p className="font-inter text-xl text-gray-400 max-w-3xl mx-auto">
            Uma constelação de empreendimentos integrados que estabelecem
            novo padrão global de excelência.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {infrastructureItems.map((item, index) => {
            return (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] p-8 rounded-3xl border border-[#C6A75E]/20 hover:border-[#C6A75E] transition-all duration-300 hover:shadow-[0_0_40px_rgba(198,167,94,0.3)] overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C6A75E]/5 rounded-full blur-3xl group-hover:bg-[#C6A75E]/10 transition-all duration-300" />

              <div className="relative">
                <div className="mb-6 rounded-2xl overflow-hidden bg-[#0B0B0F] relative group/video">
                  {playingVideoIndex === index ? (
                    <>
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-48 object-cover"
                      >
                        <source src={item.video} type="video/mp4" />
                      </video>
                      <button
                        onClick={() => setPlayingVideoIndex(null)}
                        className="absolute top-2 right-2 bg-[#C6A75E] hover:bg-[#d4b76e] p-1.5 rounded-full transition-all duration-300"
                        aria-label="Fechar vídeo"
                      >
                        <X size={16} className="text-[#0B0B0F]" />
                      </button>
                    </>
                  ) : (
                    <div className="w-full h-48 relative cursor-pointer group/thumbnail" onClick={() => setPlayingVideoIndex(index)}>
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover/thumbnail:bg-black/20 transition-all duration-300 flex items-center justify-center">
                        <button
                          className="bg-[#C6A75E]/80 hover:bg-[#C6A75E] p-3 rounded-full transition-all duration-300 transform hover:scale-110"
                          aria-label="Reproduzir vídeo"
                        >
                          <Play size={20} className="text-[#0B0B0F] fill-[#0B0B0F]" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-[#C6A75E]/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#C6A75E]/20 transition-all duration-300">
                  <item.icon className="text-[#C6A75E]" size={28} />
                </div>

                <h3 className="font-space text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>

                <p className="font-orbitron text-2xl font-bold text-[#C6A75E]">
                  {item.metric}
                </p>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
