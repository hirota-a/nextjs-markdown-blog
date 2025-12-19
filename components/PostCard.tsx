// components/PostCard.tsx
//記事一つひとつを「カード形式」で表示するためのコンポーネント

import Link from 'next/link';
import Image from 'next/image';
import { PostData } from '@/lib/posts';

export default function PostCard({ post }: { post: PostData }) {//post の中身は、PostData というルール（型）に従ったデータですよ
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group border rounded-xl overflow-hidden hover:shadow-2xl transition duration-300 bg-white"
    >
      <div className="relative aspect-video w-full">
        <Image
          src={post.thumbnail}
          alt={post.title}
          fill
          className="object-cover object-top"
        />
      </div>
      <div className="p-5">
        <h2 className="text-xl font-bold mb-2 group-hover:text-cyan-600 transition duration-300">
          {post.title}
        </h2>
        <p className="text-gray-500 text-xs mb-3">{post.date}</p>
        <p className="text-gray-600 text-sm leading-relaxed">
          {post.description}
        </p>
      </div>
    </Link>
  );
}
