'use client';

import React from 'react';
import Button from '../ui/Button';
import { FaBrain, FaRocket, FaUsers, FaArrowRight } from 'react-icons/fa';

interface InteractiveSectionProps {
  onCTAClick: (e: React.MouseEvent) => void;
}

const InteractiveSection: React.FC<InteractiveSectionProps> = ({ onCTAClick }) => {
  const cards = [
    {
      icon: FaBrain,
      title: 'AIの可能性を探求',
      description: '最新のAI技術を駆使して、革新的なソリューションを生み出しましょう。'
    },
    {
      icon: FaRocket,
      title: '未来への挑戦',
      description: '社会課題の解決に向けて、仲間と共に挑戦する機会があなたを待っています。'
    },
    {
      icon: FaUsers,
      title: 'コミュニティの力',
      description: '志を同じくする仲間と共に成長し、日本の未来を創造していきましょう。'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-indigo-50 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20"></div>
        <div id="particles" className="absolute inset-0"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4 hover:scale-105 transition-transform duration-300">
            AIの力で未来を創造する
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-2">
            あなたのアイデアが、日本の未来を変えるかもしれません。
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card, index) => (
            <div 
              key={index}
              className={`bg-white/80 backdrop-blur-sm rounded-xl p-6 sm:p-7 md:p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer group ${
                index === 0 ? 'scroll-animate-left' : 'scroll-animate'
              }`}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                <card.icon className="text-white text-xl sm:text-2xl" aria-hidden="true" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">{card.title}</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12 sm:mt-16 bg-white/90 backdrop-blur-md rounded-xl p-6 sm:p-8 shadow-xl text-center transform hover:scale-105 transition-all duration-300 scroll-animate-scale max-w-3xl mx-auto">
          <div className="relative">
            <h3 className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-3 sm:mb-4">
              参加プラン
            </h3>
            <div className="text-3xl sm:text-4xl font-bold text-indigo-600 mb-2 relative inline-block">
              ¥1,480 / 月
              <span className="absolute -top-2 -right-12 transform rotate-12 bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-bounce">
                特別価格
              </span>
            </div>
            <p className="text-green-600 font-semibold mb-2">初月無料</p>
            <p className="text-red-500 font-semibold mb-6">次期は値上げ予定</p>
            <Button
              onClick={onCTAClick}
              variant="primary"
              size="md"
              className="!bg-gradient-to-r from-indigo-600 to-purple-600 !text-white shadow-lg hover:shadow-xl transform hover:scale-105 group border border-indigo-600 px-6 sm:px-8 py-3 sm:py-4"
              ariaLabel="参加申し込みを開始する"
            >
              <span className="group-hover:scale-105 inline-block transition-transform duration-300">参加する</span>
              <FaArrowRight className="ml-2 group-hover:translate-x-2 inline-block transition-transform duration-300" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveSection;