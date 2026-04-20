'use client';

import React from 'react';
import { FaTrophy, FaUsers, FaChartLine, FaBuilding, FaChild, FaLandmark, FaHandshake } from 'react-icons/fa';

const AchievementsSection: React.FC = () => {
  const achievements = [
    {
      icon: FaUsers,
      title: 'コミュニティ参加学生：30名以上',
      description: '2025年現在、継続的に活動している学生メンバー',
      highlight: '6ヶ月以上継続率ほぼ100%'
    },
    {
      icon: FaTrophy,
      title: '神戸市 AI Festival 出展 & ワークショップ登壇',
      description: 'gakuse.aiチームが登壇し、ChatGPTやNotebookLMを使ったAI活用法を共有',
      image: '/achievements/ai-festival.webp'
    },
    {
      icon: FaChild,
      title: 'SHIFT AI「子ども向けAIコーディングセミナー」講師',
      description: '「AIでゲームを作ろう」をテーマに、小学生向けワークショップを実施',
      image: '/achievements/shift-ai.webp'
    },
    {
      icon: FaLandmark,
      title: '国会議員会館での登壇',
      description: '「若者×AIの未来」をテーマに政策関係者に向け講演',
      image: '/achievements/diet.webp'
    },
    {
      icon: FaHandshake,
      title: '企業連携プロジェクト',
      description: '学生メンバーが実際に企業のDX・業務自動化をサポート',
      tech: '使用技術：Dify / n8n / Google Apps Script',
      image: '/achievements/enterprise.webp'
    }
  ];

  return (
    <section id="achievements" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
            実績・これまでの活動
          </h2>
        </div>

        {/* ハイライト統計 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {achievements.slice(0, 1).map((achievement, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 sm:p-8 text-white shadow-xl scroll-animate"
            >
              <div className="flex items-center mb-4">
                <achievement.icon className="text-4xl sm:text-5xl mr-4" />
                <h3 className="text-xl sm:text-2xl font-bold">{achievement.title}</h3>
              </div>
              <p className="text-indigo-100 text-base sm:text-lg mb-2">{achievement.description}</p>
              <p className="text-yellow-300 font-bold text-lg sm:text-xl">{achievement.highlight}</p>
            </div>
          ))}
        </div>

        {/* 主な活動実績 */}
        <div className="space-y-8 sm:space-y-12">
          {achievements.slice(1).map((achievement, index) => (
            <div
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-6 sm:gap-8 scroll-animate`}
            >
              <div className={`flex-1 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                <div className="bg-indigo-50 rounded-xl p-6 sm:p-8 h-full">
                  <div className="flex items-center mb-4">
                    <achievement.icon className="text-3xl sm:text-4xl text-indigo-600 mr-4" />
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">{achievement.title}</h3>
                  </div>
                  <p className="text-gray-700 text-base sm:text-lg mb-3">{achievement.description}</p>
                  {achievement.tech && (
                    <p className="text-indigo-600 font-semibold text-sm sm:text-base">{achievement.tech}</p>
                  )}
                </div>
              </div>
              <div className="flex-1 w-full lg:w-auto">
                <div className="bg-gray-200 rounded-xl aspect-video flex items-center justify-center overflow-hidden">
                  {achievement.image ? (
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="text-gray-400 text-center p-8">
                      <achievement.icon className="text-6xl mb-4 mx-auto" />
                      <p className="text-sm">写真準備中</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
