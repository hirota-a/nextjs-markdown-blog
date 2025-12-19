//lib\posts.js
//ファイル読み込み用の共通関数
//postsディレクトリからMarkdownファイルを読み込み、メタデータを抽出して日付順にソートする

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'posts');

export type PostData = {
  slug: string;
  title: string;
  date: string;
  thumbnail: string;
  description: string; // 本文100文字用
};

export function getSortedPostsData(): PostData[] {
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    // 本文から100文字抽出（HTMLタグを除去して純粋なテキストから）
    const description = content.slice(0, 100).replace(/[#*`\n]/g, '') + '...';

    return {
      slug,
      description,
      title: data.title,
      date: data.date,
      thumbnail: data.thumbnail || '/images/default.jpg', // デフォルト画像
    };
  });
  return allPostsData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  // 最新日付順に並び変える
}
