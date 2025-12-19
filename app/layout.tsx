//app/layout.js
//全体レイアウト
// 要素を並べる, 上から下に縦一列,最小の高さを画面（ブラウザの表示領域）いっぱい
// flex-1でメインが余ったスペースを全部取る,横幅の最大値, 画面中央に配置,左右に少し余白

import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './globals.css';
import { Kaisei_Opti } from 'next/font/google';

// フォントの設定 Next.js（App Router）を使っている場合は、tailwind.config.js に書く方法は使わなくていい　componentsが使えるから
const kaisei = Kaisei_Opti({
  weight: ['400', '700'], 
  subsets: ['latin'],
  variable: '--font-kaisei', // CSS変数名
});

export default function RootLayout({ children }: { children: React.ReactNode }) {// childrenは各ページの中身
  return (
    // フォント変数を追加
    <html lang="ja" className={`${kaisei.variable}`}>
      <body>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 max-w-4xl w-full mx-auto px-4">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
