'use client';

import React from 'react';
import { FaPortrait, FaUsers } from 'react-icons/fa';

const FutureSection: React.FC = () => {
  const futurePlans = [
    {
      icon: FaPortrait,
      title: 'AIポートフォリオ生成アプリ（開発中）',
      description: 'AIツールを使って、自分の経験やスキルを魅力的なポートフォリオとして作成できるアプリ。AIの力を借りながら、自分らしいポートフォリオを効率的に作成できます。',
      status: '開発中'
    },
    {
      icon: FaUsers,
      title: 'ポートフォリオSNS（構想中）',
      description: 'ポートフォリオをSNSとして活用できるプラットフォーム。学生同士がスワイプで出会い、プロジェクトや価値観でマッチング。企業は優秀な学生を検索・採用でき、AIスキルやプロジェクト実績で学生を効率的に発見・採用できます。学生は企業との出会いの機会を獲得し、自分のポートフォリオをアピールできます。',
      status: '構想中'
    }
  ];

  return (
    <section id="future" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-indigo-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
              次のステップ：AI×ポートフォリオ × マッチング
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
              gakuse.aiは、学生コミュニティに留まらず、<strong className="text-indigo-600">AIネイティブ世代のキャリアOS</strong>を構築します。
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {futurePlans.map((plan, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 scroll-animate"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <plan.icon className="text-white text-2xl sm:text-3xl" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-800">{plan.title}</h3>
                      <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs sm:text-sm font-semibold rounded-full">
                        {plan.status}
                      </span>
                    </div>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                      {plan.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FutureSection;
