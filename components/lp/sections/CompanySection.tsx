'use client';

import React from 'react';
import Button from '../ui/Button';
import { FaBuilding, FaHandshake, FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';

const CompanySection: React.FC = () => {
  const handleCompanyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open('mailto:contact@gakuse.ai?subject=企業・教育機関連携のご相談', '_blank');
  };

  const services = [
    {
      icon: FaHandshake,
      title: '業務自動化・AI導入PoCの共同推進',
      description: '学生チームと企業が協力して、実践的なAI導入プロジェクトを推進します。'
    },
    {
      icon: FaBuilding,
      title: '学生チームによる社内DX・業務効率化支援',
      description: 'Dify・n8n・GASを活用した業務自動化を、学生メンバーがサポートします。'
    },
    {
      icon: FaGraduationCap,
      title: '教育機関とのカリキュラム・講義連携',
      description: 'AI教育プログラムの共同開発や、学生向け講義の実施が可能です。'
    },
    {
      icon: FaCalendarAlt,
      title: 'イベント・勉強会の協賛・共催',
      description: 'AI関連イベントや勉強会の協賛・共催パートナーを募集しています。'
    }
  ];

  return (
    <section id="company" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-indigo-50 to-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
              企業・協賛・教育機関の方へ
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
              gakuse.aiでは、学生の実践プロジェクトと企業のDX課題を結びつける取り組みを行っています。
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-8 scroll-animate">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 sm:mb-8">
              支援・連携メニュー
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-indigo-50 rounded-xl p-5 sm:p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start mb-3">
                    <service.icon className="text-2xl sm:text-3xl text-indigo-600 mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{service.title}</h4>
                      <p className="text-sm sm:text-base text-gray-600">{service.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 text-center">
              <p className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
                → 協賛企業・教育機関を随時募集しています。
              </p>
              <Button
                onClick={handleCompanyClick}
                variant="primary"
                size="lg"
                className="!bg-gradient-to-r !from-indigo-600 !to-purple-600 hover:!from-indigo-700 hover:!to-purple-700 !text-white !shadow-lg"
                ariaLabel="学生と連携したい方はこちら"
              >
                学生と連携したい方はこちら
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanySection;
