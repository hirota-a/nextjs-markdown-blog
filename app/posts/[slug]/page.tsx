//app\posts\[slug\]/page.tsx
//# 記事詳細ページ

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Image from 'next/image';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const filePath = path.join(process.cwd(), 'posts', `${slug}.md`);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);

  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkRehype)
    .use(rehypeStringify)
    .process(content);
  const contentHtml = processedContent.toString();

  return (
    <div className="max-w-3xl mx-auto py-10">
      <div className="relative aspect-video max-w-xl mx-auto h-40 md:h-96 w-full mb-8 rounded-2xl overflow-hidden">
        <Image
          src={data.thumbnail}
          alt={data.title}
          fill
          className="object-cover object-top"
        />
      </div>
      <article className="prose lg:prose-xl max-w-none">
        <p className="text-gray-500 mb-0">投稿日: {data.date}</p>
        <h1 className="mt-2">{data.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
      </article>
    </div>
  );
}
