'use client';

import React from 'react';
import Button from '../ui/Button';

interface HeroSectionProps {
  onCTAClick: (e: React.MouseEvent) => void;
  onCompanyClick?: (e: React.MouseEvent) => void;
  onSponsorClick?: (e: React.MouseEvent) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onCTAClick, onCompanyClick, onSponsorClick }) => {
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
    <section className='relative pt-16 sm:pt-20 overflow-hidden' role='region' aria-label='Hero Section'>
      {/* Background Image Container */}
      <div className='absolute inset-0 z-0'>
        <img
          src='/gakuse-ai-lp-top.jpg'
          alt='AI技術と若い学生が協力している未来的なデジタル風景'
          className='w-full h-full object-cover'
          loading='eager'
          fetchPriority='high'
        />
        {/* Gradient overlay for text readability */}
        <div className='absolute inset-0 bg-gradient-to-r from-indigo-900/70 via-indigo-800/50 to-transparent'></div>
      </div>
      
      {/* Content Container */}
      <div className='container relative z-10 mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24 flex flex-col items-start min-h-[500px] md:min-h-[600px] lg:min-h-[700px] justify-center'>
        <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-4 sm:mb-6 scroll-animate'>
          <span className="block">AIで、自分の人生を</span>
          <span className="block">デザインする。</span>
        </h1>
        <p className='text-lg sm:text-xl md:text-2xl lg:text-3xl text-indigo-100 mb-4 sm:mb-6 max-w-3xl leading-relaxed'>
          gakuse.ai は、AIを武器に「自分の可能性」を広げる学生AIコミュニティ。
        </p>
        <p className='text-base sm:text-lg md:text-xl text-indigo-200 mb-6 sm:mb-8 max-w-3xl leading-relaxed'>
          学生生活・就活・起業、すべてにAIを活かす力を身につけ、アントレプレナーシップを育む。
        </p>
        
        {/* 3期生募集バナー */}
        <button
          onClick={onCTAClick}
          className='bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-4 sm:px-6 py-3 sm:py-4 rounded-lg mb-6 sm:mb-8 shadow-xl animate-pulse hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer text-left w-full sm:w-auto'
          aria-label='3期生募集フォームを開く'
        >
          <p className='text-sm sm:text-base md:text-lg font-bold'>
            🎉 第3期メンバー募集開始！期間限定で1ヶ月無料クーポン配布中
          </p>

        </button>

        {/* CTA Buttons */}
        <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 flex-wrap'>
          <Button
            onClick={onCTAClick}
            variant='primary'
            size='lg'
            ariaLabel='学生として参加する'
            className='!bg-gradient-to-r !from-indigo-600 !to-purple-600 hover:!from-indigo-700 hover:!to-purple-700 !text-white !shadow-lg hover:!shadow-xl font-bold px-8 py-4 text-lg'
          >
            学生として参加する
          </Button>
          <Button
            onClick={handleCompanyClick}
            variant='secondary'
            size='lg'
            ariaLabel='企業・教育機関'
            className='!bg-gradient-to-r !from-indigo-500 !to-violet-500 hover:!from-indigo-600 hover:!to-violet-600 !text-white !border-transparent !shadow-lg hover:!shadow-xl font-bold px-8 py-4 text-lg'
          >
            連携したい企業・教育機関の方
          </Button>
          <Button
            onClick={handleSponsorClick}
            variant='secondary'
            size='lg'
            ariaLabel='協賛・支援の相談をする'
            className='bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 border-2 border-yellow-400 hover:from-yellow-500 hover:to-orange-600 font-bold px-8 py-4 text-lg'
          >
            協賛・支援の相談をする
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
