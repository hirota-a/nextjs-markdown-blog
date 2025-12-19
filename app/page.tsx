//app\page.js
//記事一覧 (getSortedPostsDataを使用)

import { getSortedPostsData } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export default function Home() {
  const posts = getSortedPostsData();

  return (
    <div className="py-10">
      <h1 className="text-3xl text-slate-500 font-bold mb-10 text-center">Blog Articles</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
