'use client';

import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'バイトと両立できますか？',
      answer: 'はい、両立可能です。gakuse.aiは週2回のハンズオンとオンラインでの活動が中心のため、バイトとの両立がしやすい設計になっています。多くのメンバーがバイトやアルバイトと並行して参加しています。'
    },
    {
      question: 'プログラミング初心者でも大丈夫？',
      answer: 'はい、大丈夫です。初心者向けのカリキュラムとサポート体制を整えています。LLMやn8n、Difyなどのツールは、プログラミング経験がなくても使えるものが多く、実践を通じて自然にスキルが身につきます。'
    },
    {
      question: 'どうすれば収入につながりますか？',
      answer: '企業連携プロジェクトへの参画や、学んだスキルを活かしたフリーランス案件の紹介など、収入につながる機会を提供しています。また、AIツールを使った業務自動化のスキルは、就活や副業にも直結します。'
    },
    {
      question: '就活やポートフォリオに使えますか？',
      answer: 'はい、非常に有効です。gakuse.aiでの活動実績やプロジェクトは、就活のポートフォリオとして活用できます。実際に企業連携プロジェクトに参加した経験は、面接でも高く評価されます。'
    },
    {
      question: '起業したい人向けですか？',
      answer: 'はい、起業を目指す学生にも最適です。AIツールを使ったプロダクト開発の経験や、企業との連携経験は、起業の準備として非常に有効です。また、同じ志を持つ仲間との出会いも期待できます。'
    },
    {
      question: 'オフライン勉強会はどこでやってますか？',
      answer: '渋谷を拠点に週次でオフライン勉強会を開催しています。詳細な場所やスケジュールは、参加後にSlack/Discordで共有されます。オンラインでの参加も可能です。'
    },
    {
      question: '1ヶ月無料期間が終わったらどうなりますか？',
      answer: '1ヶ月無料期間終了後は、自動的に月額1,480円（税込）の有料プランに移行します。継続を希望しない場合は、期間終了前に解約手続きを行っていただければ、追加の料金は発生しません。'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
              FAQ（よくある質問）
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              AIで"生活を変えたい学生"向けの質問集
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border-2 border-indigo-100 rounded-xl overflow-hidden hover:border-indigo-300 transition-all duration-300 scroll-animate"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 sm:px-8 sm:py-5 text-left flex items-center justify-between hover:bg-indigo-50 transition-colors duration-200"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-base sm:text-lg font-bold text-gray-800 pr-4">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <FaChevronUp className="text-indigo-600 flex-shrink-0" />
                  ) : (
                    <FaChevronDown className="text-indigo-600 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 sm:px-8 pb-4 sm:pb-5">
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
