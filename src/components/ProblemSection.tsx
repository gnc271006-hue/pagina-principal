import React from 'react';
import { Sunrise, Users2, Clock3, Compass } from 'lucide-react';
import { HandDrawnHighlight } from './HandDrawnHighlight';

export const ProblemSection: React.FC = () => {
  const situations = [
    {
      icon: Sunrise,
      title: 'Acordar mais cansado do que foi dormir',
      text: 'Passar 7 ou 8 horas na cama, mas levantar sem energia, irritado e com a garganta seca por causa das noites mal dormidas.'
    },
    {
      icon: Users2,
      title: 'Clima pesado e desconforto no quarto',
      text: 'Cotoveladas na madrugada, alguém indo dormir no sofá ou a culpa constante de atrapalhar o sono de quem você ama.'
    },
    {
      icon: Clock3,
      title: 'Vergonha de dormir fora de casa',
      text: 'Evitar viagens com amigos, visitas a parentes ou dividir quarto pelo medo de virar motivo de piada por causa do barulho.'
    },
    {
      icon: Compass,
      title: 'Dinheiro gasto com soluções temporárias',
      text: 'Fitas nasais, travesseiros caros e sprays que prometem alívio imediato, mas não fortalecem a musculatura da garganta.'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-white border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#142B4A] tracking-tight leading-[1.48]">
            O ronco não rouba apenas o silêncio. Ele{' '}
            <HandDrawnHighlight>rouba a sua energia e a paz do quarto.</HandDrawnHighlight>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#2B4B70] leading-relaxed">
            Pequenos ajustes na musculatura antes de dormir fazem toda a diferença entre uma noite agitada e um descanso profundo e silencioso.
          </p>
        </div>

        {/* 4 Situation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {situations.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-[#DCEBFA]/35 border border-[#DCEBFA] rounded-2xl p-6 sm:p-7 transition-all hover:bg-[#DCEBFA]/55 hover:shadow-sm flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-[#DCEBFA] text-[#142B4A] flex items-center justify-center shrink-0 shadow-xs">
                  <Icon className="w-6 h-6 text-[#142B4A]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#142B4A] text-lg mb-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#2B4B70] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
