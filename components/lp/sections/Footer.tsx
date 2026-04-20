'use client';

import React, { useEffect, useId, useState } from 'react';
import Link from '../ui/Link';
import { FaFacebook, FaInstagram, FaXTwitter, FaYoutube } from 'react-icons/fa6';

const Footer: React.FC = () => {
  const privacyTitleId = useId();
  const privacyDescId = useId();
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const tokushoTitleId = useId();
  const tokushoDescId = useId();
  const [isTokushoOpen, setIsTokushoOpen] = useState(false);

  useEffect(() => {
    if (!isPrivacyOpen && !isTokushoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPrivacyOpen(false);
        setIsTokushoOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPrivacyOpen, isTokushoOpen]);

  // TODO: 必要に応じて公式リンクに差し替えてください（ユーザー指定があれば反映します）
  const officialLinks = {
    x: 'https://x.com/sora19ai',
    instagram: 'https://www.instagram.com/sora19ai/',
    youtube: 'https://www.youtube.com/',
    facebook: 'https://www.facebook.com/profile.php?id=100032731815226',
  };

  const socialLinks = [
    { 
      href: officialLinks.x,
      icon: FaXTwitter,
      ariaLabel: "Xアカウントをフォロー",
      title: "X"
    },
    { 
      href: officialLinks.instagram,
      icon: FaInstagram, 
      ariaLabel: "Instagram（@sora19ai）を開く",
      title: "Instagram（@sora19ai）"
    },
    { 
      href: officialLinks.facebook,
      icon: FaFacebook,
      ariaLabel: "Facebookページを開く",
      title: "Facebook"
    },
    { 
      href: officialLinks.youtube,
      icon: FaYoutube,
      ariaLabel: "YouTubeチャンネルを開く",
      title: "YouTube"
    }
  ];

  const navLinks = [
    { href: "#", label: "ホーム", ariaLabel: "ホームページに移動" },
    { href: "#about", label: "コミュニティについて", ariaLabel: "コミュニティについてのセクションに移動" },
    { href: "#features", label: "活動内容", ariaLabel: "活動内容のセクションに移動" },
    { href: "#company", label: "企業・協賛・教育機関の方", ariaLabel: "企業・協賛・教育機関の方向けセクションに移動" }
  ];

  const supportLinks = [
    { href: "#faq", label: "よくある質問", ariaLabel: "よくある質問のセクションに移動" },
    { href: "#privacy", label: "プライバシーポリシー", ariaLabel: "プライバシーポリシーを開く（ポップアップ）" },
    { href: "#tokusho", label: "特定商取引法に基づく表記", ariaLabel: "特定商取引法に基づく表記を開く（ポップアップ）" },
    { href: "#contact", label: "お問い合わせ", ariaLabel: "お問い合わせセクションに移動" }
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">gakuse.ai</h3>
            <p className="text-gray-400">
              AIで、自分の人生をデザインする。<br />
              学生コミュニティ
            </p>
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                  ariaLabel={social.ariaLabel}
                  title={social.title}
                >
                  <social.icon className="text-xl" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">リンク</h4>
            <ul className="space-y-2">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                    ariaLabel={link.ariaLabel}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">サポート</h4>
            <ul className="space-y-2">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                    ariaLabel={link.ariaLabel}
                    onClick={(e) => {
                      if (link.href === '#privacy') {
                        e.preventDefault();
                        setIsPrivacyOpen(true);
                        setIsTokushoOpen(false);
                        return;
                      }
                      if (link.href === '#tokusho') {
                        e.preventDefault();
                        setIsTokushoOpen(true);
                        setIsPrivacyOpen(false);
                        return;
                      }
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div id="contact">
            <h4 className="text-lg font-semibold mb-4">お問い合わせ</h4>
            <p className="text-gray-400 mb-4">
              ご質問やお問い合わせは X（旧Twitter）までお願いします。
            </p>
            <Link
              href={officialLinks.x}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300 cursor-pointer flex items-center"
              ariaLabel="Xアカウント @sora19ai に連絡する"
            >
              <FaXTwitter className="mr-2" aria-hidden="true" />
              @sora19ai
            </Link>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>© 2025 gakuse.ai All rights reserved.</p>
        </div>
      </div>

      {isPrivacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby={privacyTitleId}
          aria-describedby={privacyDescId}
          onClick={() => setIsPrivacyOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white text-gray-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <h3 id={privacyTitleId} className="text-lg font-bold">
                プライバシーポリシー
              </h3>
              <button
                type="button"
                className="rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
                onClick={() => setIsPrivacyOpen(false)}
                aria-label="プライバシーポリシーを閉じる"
              >
                閉じる
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
              <p id={privacyDescId} className="text-sm text-gray-600">
                gakuse.ai（以下「当サービス」）は、ユーザーの個人情報を適切に取り扱うため、以下の方針に基づきプライバシー保護に努めます。
              </p>

              <div className="mt-5 space-y-4 text-sm leading-6 text-gray-800">
                <section>
                  <h4 className="font-semibold">1. 取得する情報</h4>
                  <p className="text-gray-700">
                    お問い合わせ時のメールアドレス、フォーム入力内容、アクセス解析のためのCookie等を取得する場合があります。
                  </p>
                </section>

                <section>
                  <h4 className="font-semibold">2. 利用目的</h4>
                  <p className="text-gray-700">
                    取得した情報は、サービス提供・改善、問い合わせ対応、重要なお知らせの通知、不正利用防止のために利用します。
                  </p>
                </section>

                <section>
                  <h4 className="font-semibold">3. 第三者提供</h4>
                  <p className="text-gray-700">
                    法令に基づく場合を除き、本人の同意なく個人情報を第三者へ提供しません。
                  </p>
                </section>

                <section>
                  <h4 className="font-semibold">4. 外部サービス</h4>
                  <p className="text-gray-700">
                    利用状況の把握や機能提供のため、外部サービス（分析・認証等）を利用する場合があります。各サービスのプライバシーポリシーをご確認ください。
                  </p>
                </section>

                <section>
                  <h4 className="font-semibold">5. お問い合わせ</h4>
                  <p className="text-gray-700">
                    本ポリシーに関するお問い合わせは、<span className="font-medium">contact@gakuse.ai</span> までご連絡ください。
                  </p>
                </section>

                <section>
                  <h4 className="font-semibold">6. 改定</h4>
                  <p className="text-gray-700">
                    必要に応じて本ポリシーを改定することがあります。改定後は本ページ（ポップアップ表示内容）にて告知します。
                  </p>
                </section>
              </div>
            </div>

            <div className="border-t border-gray-200 px-6 py-4 text-right">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
                onClick={() => setIsPrivacyOpen(false)}
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}

      {isTokushoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby={tokushoTitleId}
          aria-describedby={tokushoDescId}
          onClick={() => setIsTokushoOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white text-gray-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <h3 id={tokushoTitleId} className="text-lg font-bold">
                特定商取引法に基づく表記
              </h3>
              <button
                type="button"
                className="rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
                onClick={() => setIsTokushoOpen(false)}
                aria-label="特定商取引法に基づく表記を閉じる"
              >
                閉じる
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
              <p id={tokushoDescId} className="text-sm text-gray-600">
                本ページは「特定商取引法に基づく表記」です。詳細な料金・支払方法・解約条件・返金条件などは、各サービスページに表示します。
              </p>

              <div className="mt-5 space-y-4 text-sm leading-6 text-gray-800">
                <section>
                  <h4 className="font-semibold">販売事業者</h4>
                  <p className="text-gray-700">gakuse.ai</p>
                </section>

                <section>
                  <h4 className="font-semibold">運営責任者</h4>
                  <p className="text-gray-700">福島楓人</p>
                </section>

                <section>
                  <h4 className="font-semibold">所在地</h4>
                  <p className="text-gray-700">請求があった場合に遅滞なく開示します</p>
                </section>

                <section>
                  <h4 className="font-semibold">連絡先</h4>
                  <p className="text-gray-700">
                    <span className="font-medium">contact@gakuse.ai</span>
                  </p>
                  <p className="text-gray-700">
                    電話番号：<a className="font-medium underline hover:no-underline" href="tel:08092868734">080-9286-8734</a>
                  </p>
                </section>

                <section>
                  <h4 className="font-semibold">販売価格</h4>
                  <p className="text-gray-700">各商品・サービスページに表示します</p>
                </section>

                <section>
                  <h4 className="font-semibold">商品代金以外の必要料金</h4>
                  <p className="text-gray-700">インターネット接続料金等はお客様のご負担となります</p>
                </section>

                <section>
                  <h4 className="font-semibold">支払方法・支払時期</h4>
                  <p className="text-gray-700">各サービスページに表示します</p>
                </section>

                <section>
                  <h4 className="font-semibold">提供時期</h4>
                  <p className="text-gray-700">決済完了後、所定の手続きに従い提供します</p>
                </section>

                <section>
                  <h4 className="font-semibold">返品・キャンセル</h4>
                  <p className="text-gray-700">
                    解約条件・返金条件は各サービスページに表示します。
                  </p>
                </section>
              </div>
            </div>

            <div className="border-t border-gray-200 px-6 py-4 text-right">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
                onClick={() => setIsTokushoOpen(false)}
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;