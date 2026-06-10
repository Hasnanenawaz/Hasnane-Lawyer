import { supabase, type Blog } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'

export const revalidate = 60

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const { slug } = await params
    const { data } = await supabase
      .from('blogs')
      .select('title, excerpt, meta_title, meta_description, cover_image')
      .eq('slug', slug)
      .eq('published', true)
      .single()

    if (!data) return { title: 'Not Found' }
    return {
      title: data.meta_title ?? data.title,
      description: data.meta_description ?? data.excerpt,
      openGraph: {
        title: data.meta_title ?? data.title,
        description: data.meta_description ?? data.excerpt ?? undefined,
        images: data.cover_image ? [data.cover_image] : [],
      },
    }
  } catch { return { title: 'Blog' } }
}

async function getBlog(slug: string): Promise<Blog | null> {
  try {
    const { data, error } = await supabase
      .from('blogs').select('*').eq('slug', slug).eq('published', true).single()
    return error ? null : data
  } catch { return null }
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const blog = await getBlog(slug)
  if (!blog) notFound()

  return (
    <main style={{ minHeight: '100vh', background: '#f8f6f0', paddingTop: 100, paddingBottom: 80 }}>
      {/* Hero bar */}
      <div style={{ background: '#0f1f40', padding: '48px 0 64px', marginBottom: -32 }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 2rem' }}>
          <Link href="/blog" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            color: 'rgba(255,255,255,0.6)', fontSize: 13, fontWeight: 600,
            textDecoration: 'none', marginBottom: 24,
            transition: 'color 0.2s',
          }}>
            ← Back to Blog
          </Link>
          <p style={{ color: '#c9a227', fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>
            {formatDate(blog.created_at)}
          </p>
          <h1 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(26px, 4vw, 48px)',
            fontWeight: 900, color: '#ffffff', lineHeight: 1.25,
          }}>
            {blog.title}
          </h1>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 2rem' }}>
        {/* Article card */}
        <article style={{
          background: '#ffffff', borderRadius: 20,
          boxShadow: '0 8px 40px rgba(15,31,64,0.10)',
          overflow: 'hidden',
          border: '1px solid #e8e3d8',
        }}>
          {/* Cover image */}
          {blog.cover_image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={blog.cover_image} alt={blog.title}
              style={{ width: '100%', maxHeight: 460, objectFit: 'cover', display: 'block' }}
            />
          )}

          <div style={{ padding: 'clamp(28px, 5vw, 56px)' }}>
            {/* Excerpt */}
            {blog.excerpt && (
              <p style={{
                fontSize: 18, color: '#4a5568', lineHeight: 1.8,
                borderLeft: '4px solid #c9a227', paddingLeft: 20,
                marginBottom: 32, fontStyle: 'italic',
              }}>
                {blog.excerpt}
              </p>
            )}

            {/* Content */}
            <div className="blog-content" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
              {blog.content}
            </div>
          </div>
        </article>

        {/* Footer */}
        <div style={{ marginTop: 48, textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 12,
            background: '#0f1f40', borderRadius: 12, padding: '14px 24px',
            marginBottom: 24, border: '1px solid rgba(201,162,39,0.3)',
          }}>
            <span style={{ fontSize: 20 }}>⚖</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ color: '#c9a227', fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>Written by</div>
              <div style={{ color: '#ffffff', fontFamily: 'var(--font-playfair)', fontWeight: 700, fontSize: 15 }}>Hasnane Nawaz</div>
            </div>
          </div>
          <br />
          <Link href="/blog" style={{
            display: 'inline-block', padding: '12px 28px', borderRadius: 8,
            border: '2px solid #0f1f40', color: '#0f1f40', fontWeight: 700,
            fontSize: 13, letterSpacing: 1, textTransform: 'uppercase',
            textDecoration: 'none', transition: 'all 0.3s',
          }}>
            ← All Articles
          </Link>
        </div>
      </div>
    </main>
  )
}
