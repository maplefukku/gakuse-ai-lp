'use client';

import React from 'react';
import Button from '../ui/Button';
import { 
  FaLaptopCode, 
  FaNewspaper, 
  FaBook, 
  FaHeadset, 
  FaHandshake,
  FaShareAlt
} from 'react-icons/fa';

interface FeaturesSectionProps {
  onCTAClick: (e: React.MouseEvent) => void;
}

const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onCTAClick }) => {
  const features = [
    {
      icon: FaLaptopCode,
      title: '週2ハンズオン + 開発サポート',
      description: 'LLM・n8n・Dify・Webアプリ開発を実践形式で。課題を"AIで解く力"を養います。'
    },
    {
      icon: FaNewspaper,
      title: '最新AIニュース共有 & ナレッジWiki',
      description: 'Claude Code / Obsidian / Manus などの実践ノウハウをまとめ、メンバーで研究。'
    },
    {
      icon: FaHeadset,
      title: '24h作業VC × オフライン勉強会',
      description: '東京拠点のオフライン勉強会＆オンライン作業通話。仲間と一緒に継続できる環境。'
    },
    {
      icon: FaHandshake,
      title: '企業DXプロジェクトに学生が参画',
      description: 'Dify・n8n・GASを使って企業の業務自動化支援を実施中。'
    },
    {
      icon: FaBook,
      title: '小さなプロダクトを作り、公開する文化',
      description: 'ただの勉強ではなく、「作る・出す・見せる」を繰り返す実践型。'
    },
    {
      icon: FaShareAlt,
      title: 'SNS運用で実践的なマーケティングを学ぶ',
      description: 'X（旧Twitter）やInstagramなどで実際に運用しながら、SNSマーケティングのノウハウを身につけます。'
    }
  ];

  return (
    <section id="features" className="py-12 sm:py-16 lg:py-20 bg-indigo-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
            gakuse.aiでできること
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0 mb-2">
            "AIを学ぶ場所"ではなく、"AIで動く場所"
          </p>
        </div>
        
        {/* モバイル: 2列、タブレット以上: 3列レスポンシブ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 scroll-animate"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <feature.icon className="text-indigo-600 text-xl sm:text-2xl lg:text-3xl" aria-hidden="true" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 leading-tight">
                {index + 1}. {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;