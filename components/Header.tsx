//components/Header.tsx

import Link from 'next/link';

const Header = () => {//アロー関数で Header コンポーネントを定義
  return (
    <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto h-16 flex items-center px-6">
        <Link
          href="/"
          className="text-2xl font-black tracking-tighter text-cyan-600 font-(family-name:--font-kaisei)"//font-black: 最も太いフォントウェイト tracking-tighter: 文字と文字の間隔（字間）狭め
        >
          きまぐれ雑記
        </Link>
      </div>
    </header>
  );
}

export default Header;