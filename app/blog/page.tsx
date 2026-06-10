import Link from 'next/link'
import { supabase, type Blog } from '@/lib/supabase'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog | Hasnane Nawaz',
  description: 'Legal insights, analysis, and perspectives on law, technology, and justice by Hasnane Nawaz.',
}

export const revalidate = 60

type BlogCard = Pick<Blog, 'id' | 'title' | 'slug' | 'excerpt' | 'cover_image' | 'created_at'>

async function getBlogs(): Promise<BlogCard[]> {
  try {
    const { data, error } = await supabase
      .from('blogs')
      .select('id, title, slug, excerpt, cover_image, created_at')
      .eq('published', true)
      .order('created_at', { ascending: false })
    if (error) return []
    return data ?? []
  } catch { return [] }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()
}

export default async function BlogPage() {
  const blogs = await getBlogs()

  return (
    <main style={{ minHeight: '100vh', background: '#f8f6f0', paddingTop: 100, paddingBottom: 80 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
            <div className="gold-divider" />
          </div>
          <p style={{ color: '#c9a227', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 700, marginBottom: 12 }}>
            Legal Insights
          </p>
          <h1 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900, color: '#0f1f40', marginBottom: 16 }}>
            The Blog
          </h1>
          <p style={{ color: '#6b7280', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>
            Perspectives on law, technology, justice, and the evolving legal landscape
          </p>
        </div>

        {/* Empty state */}
        {blogs.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>⚖</div>
            <p style={{ color: '#6b7280', fontSize: 18 }}>No articles yet — check back soon!</p>
          </div>
        )}

        {/* Featured first post */}
        {blogs.length > 0 && (
          <Link href={`/blog/${blogs[0].slug}`} style={{ textDecoration: 'none', display: 'block', marginBottom: 32 }}>
            <article style={{
              background: '#0f1f40', borderRadius: 20, overflow: 'hidden',
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              minHeight: 380,
              transition: 'transform 0.3s, box-shadow 0.3s',
              border: '1px solid rgba(201,162,39,0.2)',
            }}
              className="card-hover featured-article"
            >
              <div style={{
                padding: '48px 52px', display: 'flex',
                flexDirection: 'column', justifyContent: 'center',
              }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.4)',
                  color: '#c9a227', padding: '5px 14px', borderRadius: 20,
                  fontSize: 11, fontWeight: 700, letterSpacing: 1, marginBottom: 20, alignSelf: 'flex-start',
                }}>
                  ★ Featured
                </span>
                <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: 'rgba(255,255,255,0.45)', marginBottom: 12, textTransform: 'uppercase' }}>
                  {formatDate(blogs[0].created_at)}
                </p>
                <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(20px, 2.5vw, 30px)', fontWeight: 800, color: '#ffffff', lineHeight: 1.35, marginBottom: 16 }}>
                  {blogs[0].title}
                </h2>
                {blogs[0].excerpt && (
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
                    {blogs[0].excerpt}
                  </p>
                )}
                <span style={{ color: '#c9a227', fontWeight: 700, fontSize: 13, letterSpacing: 0.5 }}>
                  Read Article →
                </span>
              </div>
              <div style={{ background: '#ede9df', position: 'relative', overflow: 'hidden', minHeight: 240 }}>
                {blogs[0].cover_image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={blogs[0].cover_image} alt={blogs[0].title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, opacity: 0.2 }}>⚖</div>
                )}
              </div>
            </article>
          </Link>
        )}

        {/* Card grid */}
        {blogs.length > 1 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {blogs.slice(1).map(blog => (
              <Link key={blog.id} href={`/blog/${blog.slug}`} style={{ textDecoration: 'none' }}>
                <article style={{
                  background: '#ffffff', borderRadius: 18, overflow: 'hidden',
                  border: '1px solid #e8e3d8',
                  height: '100%', display: 'flex', flexDirection: 'column',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                }}
                  className="card-hover"
                >
                  <div style={{ aspectRatio: '16/9', overflow: 'hidden', background: '#ede9df' }}>
                    {blog.cover_image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={blog.cover_image} alt={blog.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, opacity: 0.3 }}>⚖</div>
                    )}
                  </div>
                  <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: '#7a8a6a', marginBottom: 10, textTransform: 'uppercase' }}>
                      {formatDate(blog.created_at)}
                    </p>
                    <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 19, fontWeight: 700, color: '#0f1f40', lineHeight: 1.35, marginBottom: 10 }}>
                      {blog.title}
                    </h2>
                    {blog.excerpt && (
                      <p style={{
                        color: '#6b7280', fontSize: 14, lineHeight: 1.65, flex: 1, marginBottom: 16,
                        display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                      }}>
                        {blog.excerpt}
                      </p>
                    )}
                    <span style={{ color: '#c9a227', fontWeight: 700, fontSize: 13 }}>Read Article →</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .featured-article { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}
