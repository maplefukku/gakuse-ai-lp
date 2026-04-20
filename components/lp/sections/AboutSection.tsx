'use client';

import React from 'react';
import Image from 'next/image';
import Button from '../ui/Button';

interface AboutSectionProps {
  onCTAClick?: (e: React.MouseEvent) => void;
}

const AboutSection: React.FC<AboutSectionProps> = ({ onCTAClick }) => {
  const handleCTAClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onCTAClick) return onCTAClick(e);
    window.open('https://forms.gle/n2zor6VJRQgMtrdx6', '_blank');
  };

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-indigo-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 sm:mb-6">
              gakuse.aiとは？
            </h2>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-8 scroll-animate">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-indigo-600 mb-4 sm:mb-6">
              ミッション：
            </h3>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-6 sm:mb-8 leading-relaxed">
              「AIを武器に、自分の人生と日本の未来をデザインできる若者を増やす。」
            </p>
            
            {/* 令和の虎の情報 */}
            <div className="mb-6 sm:mb-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 sm:p-6 border-2 border-yellow-200">
              <p className="text-base sm:text-lg text-gray-800 mb-4 font-semibold">
                🎬 令和の虎で出演・プレゼンした事業がこのgakuse.aiです
              </p>
              <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/reiwa-no-tora.png"
                  alt="令和の虎でのgakuse.aiプレゼン"
                  fill
                  className="object-cover"
                  onError={(e) => {
                    // 画像が読み込めない場合のフォールバック
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white text-lg font-bold">令和の虎 プレゼン画像</div>';
                    }
                  }}
                />
              </div>
            </div>
            
            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed">
              <p>
                学歴や時給で人生が決まる時代は終わりました。
              </p>
              <p className="font-semibold text-gray-800">
                これからは、<span className="text-indigo-600">AIを使って「自分の力で稼ぐ・学ぶ・挑戦する」学生が価値を持つ時代</span>です。
              </p>
              <p>
                gakuse.aiは、
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>AIツールを「使い倒せるスキル」</li>
                <li>一緒に挑戦できる仲間</li>
                <li>企業とのリアルプロジェクト</li>
              </ul>
              <p>
                を通じて、AI時代に自分らしく生きる学生を育てる<strong className="text-indigo-600">プラットフォーム型コミュニティ</strong>です。
              </p>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-2xl p-6 sm:p-8 text-center scroll-animate">
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2">
              「AIを学ぶ場所」ではなく、「AIで動く場所」
            </p>
            <p className="text-base sm:text-lg text-gray-600">
              ただのAIサロンではなく、AI時代の若者の生き方を再定義するプロジェクト
            </p>

            <div className="mt-5 sm:mt-6 flex justify-center">
              <Button
                onClick={handleCTAClick}
                variant="primary"
                size="md"
                ariaLabel="参加する"
                className="!bg-gradient-to-r !from-indigo-600 !to-purple-600 hover:!from-indigo-700 hover:!to-purple-700 !text-white !shadow-lg hover:!shadow-xl font-bold"
              >
                参加する
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;