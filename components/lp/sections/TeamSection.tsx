'use client';

import React from 'react';
import Image from 'next/image';

interface TeamMember {
  name: string;
  displayName: string;
  role: string;
  bio: string;
  image?: string;
}

function normalizeNextImageSrc(src: string): string {
  // next/image requires either:
  // - an absolute URL (http/https), or
  // - a root-relative path starting with "/"
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) {
    return src;
  }
  return `/${src}`;
}

const TeamSection: React.FC = () => {
  const teamMembers: TeamMember[] = [
    {
      name: '福島 楓人',
      displayName: '福島 楓人（そら）',
      role: '生成AIエンジニア・gakuse.ai代表',
      bio: '高専卒の生成AIエンジニア。学生時代から上場企業のAIシステム開発・チャットボット構築を担当。X（@sora19ai）でAI×自動化を発信しフォロワー1万人超。第一回Dify Japanコンテスト受賞、SoftBank satto公式エバンジェリスト。国会議員会館で登壇経験あり。「AI時代を"受け身でなく、仕掛ける側"に回る学生を増やす」が活動テーマ。',
      image: '/profile-icon/sora19ai.jpg'
    },
    {
      name: 'mugu',
      displayName: 'mugu',
      role: '地方AI伝道師/エンジニア',
      bio: '地方でAIを普及させるべく、香川を拠点にAI活用の在り方を模索しているエンジニア。昨年から活動を開始し、活動当時には想像もしていなかったような所まで来ることが出来ましたが、すべては環境と仲間に恵まれたおかげで、成長出来たと感じています。gakuse.aiでは、AIで未来の選択肢を増やしたい学生を本気で支援しています。現状に違和感があるなら、それが合図です。',
      image: '/profile-icon/mugu.png'
    },
    {
      name: 'らいき',
      displayName: 'らいき',
      role: '休学してAIにフルベット学生',
      bio: '私は現在、大学を1年間休学し、AIスタートアップでインターンとして働いている者です！急速に進化しているAIの状況を見ている中で、「このまま普通に就職活動をするのではなく、自分の時間とエネルギーをAIにフルベットして挑戦したい」と強く思うようになりました！その決断の結果として休学し、AIの現場に飛び込んで色んなことを学んでいる最中です！少しでも今の生活に違和感やモヤモヤがある学生は、一歩踏み出して自分が最適だと思う環境に飛び込みましょう！',
      image: '/profile-icon/raiki.png'
    }
  ];

  return (
    <section id="team" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
            運営者プロフィール
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            信頼 × 熱量を両立する運営メンバー
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br from-indigo-50 to-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                index === 0 ? 'scroll-animate-left' : 
                index === 1 ? 'scroll-animate' : 
                'scroll-animate-right'
              }`}
            >
              <div className="flex flex-col items-center mb-4">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-indigo-100 flex items-center justify-center mb-4 overflow-hidden">
                  {member.image ? (
                    <Image
                      src={normalizeNextImageSrc(member.image)}
                      alt={member.displayName}
                      width={112}
                      height={112}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                      {member.displayName.charAt(0)}
                    </div>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 text-center">
                  {member.displayName}
                </h3>
                <p className="text-sm sm:text-base text-indigo-600 font-semibold mb-3 text-center">
                  {member.role}
                </p>
              </div>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed text-center">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
