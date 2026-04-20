'use client';

import React from 'react';
import Button from '../ui/Button';

const CallToActionSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 to-indigo-800">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">変化を待つか、変化そのものになるか。</h2>
        <Button
          variant="primary"
          size="lg"
          ariaLabel="日本を変える活動に参加する"
          onClick={() => window.open('https://forms.gle/n2zor6VJRQgMtrdx6', '_blank')}
        >
          Reboot Japan ─ 参加
        </Button>
      </div>
    </section>
  );
};

export default CallToActionSection;