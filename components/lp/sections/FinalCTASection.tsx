'use client';

import React from 'react';
import Button from '../ui/Button';

interface FinalCTASectionProps {
  onCTAClick: (e: React.MouseEvent) => void;
  onCompanyClick?: (e: React.MouseEvent) => void;
  onSponsorClick?: (e: React.MouseEvent) => void;
}

const FinalCTASection: React.FC<FinalCTASectionProps> = ({ onCTAClick, onCompanyClick, onSponsorClick }) => {
  const handleCompanyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onCompanyClick) {
      onCompanyClick(e);
    } else {
      window.open('mailto:contact@gakuse.ai?subject=企業・教育機関連携のご相談', '_blank');
    }
  };

  const handleSponsorClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onSponsorClick) {
      onSponsorClick(e);
    } else {
      window.open('mailto:contact@gakuse.ai?subject=協賛・支援のご相談', '_blank');
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
          AIを"見る側"から、"動かす側"へ。
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-indigo-100 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed">
          gakuse.aiで、AI時代を生き抜くスキルと仲間を手に入れよう。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
          <Button
            onClick={onCTAClick}
            variant="primary"
            size="lg"
            className="!bg-white !text-indigo-600 hover:!bg-indigo-50 !shadow-xl font-bold px-8 py-4 text-lg"
            ariaLabel="今すぐ3期生に申し込む"
          >
            今すぐ3期生に申し込む
          </Button>
          <Button
            onClick={handleCompanyClick}
            variant="secondary"
            size="lg"
            className="!bg-white/10 backdrop-blur-sm !text-white !border-2 !border-white hover:!bg-white/20 font-bold px-8 py-4 text-lg"
            ariaLabel="企業・教育機関の方"
          >
            企業・教育機関の方
          </Button>
          <Button
            onClick={handleSponsorClick}
            variant="secondary"
            size="lg"
            className="!bg-yellow-400 !text-gray-900 hover:!bg-yellow-500 !border-2 !border-yellow-400 font-bold px-8 py-4 text-lg"
            ariaLabel="協賛・支援のご相談はこちら"
          >
            協賛・支援のご相談はこちら
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;