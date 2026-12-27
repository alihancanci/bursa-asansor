import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DISTRICTS } from '@/data';
import { BLOG_POSTS, parseBlogDateToIso } from '@/data/blog';
import BlogPostClient from './BlogPostClient';

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: paramsSlug } = await params;
  const post = BLOG_POSTS.find(p => p.slug === paramsSlug);
  
  if (!post) {
    return {
      title: 'Yazı Bulunamadı | Blog',
      robots: { index: false, follow: false },
    };
  }

  const description = post.metaDescription || post.excerpt;
  const snippetDescription = description.length > 160
    ? `${description.substring(0, 157).trimEnd()}...`
    : description;

  return {
    title: {
      absolute: post.title.length <= 60 ? post.title : `${post.title.substring(0, 57).trimEnd()}...`,
    },
    description: snippetDescription,
    keywords: post.keywords,
    alternates: {
      canonical: `https://bursakiralikasansor.com/blog/${paramsSlug}`,
    },
    openGraph: {
      title: post.title,
      description: snippetDescription,
      type: 'article',
      url: `https://bursakiralikasansor.com/blog/${post.slug}`,
      publishedTime: parseBlogDateToIso(post.date),
      modifiedTime: post.updatedAt ? `${post.updatedAt}T12:00:00+03:00` : parseBlogDateToIso(post.date),
      authors: [post.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: snippetDescription,
    }
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  const publishedIso = parseBlogDateToIso(post.date);
  const modifiedIso = post.updatedAt
    ? `${post.updatedAt}T12:00:00+03:00`
    : publishedIso;

  const mentionedDistricts = DISTRICTS.filter(
    (d) => d.slug !== "bursa-merkez" && (post.content.includes(d.name) || post.title.includes(d.name))
  );

  const imageUrl = post.image.startsWith("http")
    ? post.image
    : `https://bursakiralikasansor.com${post.image}`;

  const richSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `https://bursakiralikasansor.com/blog/${post.slug}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://bursakiralikasansor.com" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://bursakiralikasansor.com/blog" },
          { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://bursakiralikasansor.com/blog/${post.slug}` }
        ]
      },
      {
        "@type": ["Article", "BlogPosting"],
        "@id": `https://bursakiralikasansor.com/blog/${post.slug}#article`,
        "mainEntityOfPage": `https://bursakiralikasansor.com/blog/${post.slug}`,
        "url": `https://bursakiralikasansor.com/blog/${post.slug}`,
        "headline": post.title,
        "description": post.metaDescription || post.excerpt,
        "inLanguage": "tr-TR",
        "author": { "@type": "Organization", "name": "Bursa Kiralık Asansör CNC Evden Eve Nakliyat", "url": "https://bursakiralikasansor.com/hakkimizda" },
        "publisher": {
          "@type": "Organization",
          "@id": "https://bursakiralikasansor.com/#organization",
          "name": "Bursa Kiralık Asansör CNC Evden Eve Nakliyat",
          "logo": { "@type": "ImageObject", "url": "https://bursakiralikasansor.com/icon.png", "width": 512, "height": 512 }
        },
        "datePublished": publishedIso,
        "dateModified": modifiedIso,
        "image": imageUrl,
        "about": [
          { "@type": "Thing", "name": post.keywords?.[0] || post.category },
          { "@type": "Place", "name": "Bursa", "sameAs": "https://www.wikidata.org/wiki/Q40738" }
        ],
        ...(mentionedDistricts.length > 0
          ? {
              "mentions": mentionedDistricts.map((d) => ({
                "@type": "AdministrativeArea",
                "name": d.name,
                ...(d.wikidataId ? { "sameAs": `https://www.wikidata.org/wiki/${d.wikidataId}` } : {})
              }))
            }
          : {})
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(richSchema) }}
      />
      <BlogPostClient post={post} />
    </>
  );
}
