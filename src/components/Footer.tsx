import React from 'react';
import { Moon } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#080F1D] text-slate-300 py-10 text-xs">
      <div className="max-w-5xl mx-auto px-4 space-y-6">
        {/* Short compliance line */}
        <p className="text-[11px] sm:text-xs text-slate-300 text-center leading-relaxed">
          Material digital de caráter educativo e informativo. Este produto não substitui orientação ou acompanhamento médico.
        </p>

        {/* Brand and Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#142B4A] flex items-center justify-center text-white">
              <Moon className="w-4 h-4 text-[#E9B95A]" />
            </div>
            <span className="font-bold text-white text-sm">
              Exercícios para Reduzir o Ronco
            </span>
          </div>

          <div className="text-center sm:text-right text-slate-300 text-xs space-y-1">
            <p>Todos os direitos reservados.</p>
            <p className="text-[11px] text-slate-300">
              Pagamentos processados com segurança pela plataforma Kiwify.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
