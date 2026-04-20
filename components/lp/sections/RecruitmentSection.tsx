'use client';

import React from 'react';
import Button from '../ui/Button';
import { FaCheckCircle, FaUser, FaCreditCard, FaUsers } from 'react-icons/fa';

interface RecruitmentSectionProps {
  onCTAClick: (e: React.MouseEvent) => void;
}

const RecruitmentSection: React.FC<RecruitmentSectionProps> = ({ onCTAClick }) => {
  const targetAudience = [
    'バイト中心の生活から抜け出して、AIで新しい収入・キャリアを作りたい学生',
    'AIを学びながら実務や開発にも挑戦したい人',
    '将来、起業・フリーランス・発信者を目指す人'
  ];

  const steps = [
    { step: 1, title: '申込フォーム送信', icon: FaUser },
    { step: 2, title: '簡単なアンケート記入', icon: FaCheckCircle },
    { step: 3, title: '決済登録 → 1ヶ月無料開始', icon: FaCreditCard },
    { step: 4, title: 'Slack / Discordへ招待', icon: FaUsers }
  ];

  return (
    <section id="recruitment" className="py-12 sm:py-16 lg:py-20 bg-indigo-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
              3期生募集概要
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-8 scroll-animate">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <FaUser className="text-indigo-600 mr-3" />
              参加対象：
            </h3>
            <ul className="space-y-3 sm:space-y-4 mb-8">
              {targetAudience.map((item, index) => (
                <li key={index} className="flex items-start">
                  <FaCheckCircle className="text-green-500 text-xl mr-3 mt-1 flex-shrink-0" />
                  <span className="text-base sm:text-lg text-gray-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 sm:p-8 text-white mb-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">プラン：</h3>
              <div className="space-y-3">
                <p className="text-lg sm:text-xl">
                  <span className="font-bold">月額1,480円（税込）</span>
                </p>
                <p className="text-lg sm:text-xl bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg inline-block font-bold">
                  期間限定：初月1ヶ月無料クーポン配布中
                </p>
                <p className="text-sm sm:text-base text-indigo-100 mt-2">
                  ※今後のプロダクト展開に伴い、料金改定予定あり
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">参加までの流れ</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {steps.map((item, index) => (
                  <div
                    key={index}
                    className="bg-indigo-50 rounded-xl p-5 text-center hover:shadow-lg transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <item.icon className="text-white text-xl" />
                    </div>
                    <div className="text-sm font-bold text-indigo-600 mb-2">ステップ {item.step}</div>
                    <p className="text-sm text-gray-700 font-semibold">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button
              onClick={onCTAClick}
              variant="primary"
              size="lg"
              className="!bg-gradient-to-r !from-indigo-600 !to-purple-600 hover:!from-indigo-700 hover:!to-purple-700 !text-white !shadow-lg px-10 py-4 text-lg font-bold"
              ariaLabel="3期生に申し込む"
            >
              今すぐ3期生に申し込む
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecruitmentSection;
