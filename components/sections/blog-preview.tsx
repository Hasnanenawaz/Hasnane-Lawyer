import Link from 'next/link'
import { supabase, type Blog } from '@/lib/supabase'

type BlogCard = Pick<Blog, 'id' | 'title' | 'slug' | 'excerpt' | 'cover_image' | 'created_at'>

async function getLatestBlogs(): Promise<BlogCard[]> {
  try {
    const { data, error } = await supabase
      .from('blogs')
      .select('id, title, slug, excerpt, cover_image, created_at')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(3)
    if (error) return []
    return data ?? []
  } catch { return [] }
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

export async function BlogPreview() {
  const blogs = await getLatestBlogs()
  if (blogs.length === 0) return null

  return (
    <section style={{ background: '#f8faff', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ display: 'flex', marginBottom: 16 }}>
              <div className="gold-divider" />
            </div>
            <p style={{ color: '#c9a227', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 700, marginBottom: 10 }}>
              Legal Insights
            </p>
            <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, color: '#0f1f40' }}>
              Latest from the Blog
            </h2>
          </div>
          <Link
            href="/blog"
            style={{
              color: '#0f1f40', border: '2px solid #0f1f40',
              padding: '10px 28px', borderRadius: 50, fontSize: 13,
              fontWeight: 700, textDecoration: 'none', letterSpacing: 1,
              textTransform: 'uppercase', transition: 'all 0.3s ease',
              display: 'inline-block',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.background = '#0f1f40'
              ;(e.currentTarget as HTMLAnchorElement).style.color = '#e6c84a'
              ;(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'
              ;(e.currentTarget as HTMLAnchorElement).style.color = '#0f1f40'
              ;(e.currentTarget as HTMLAnchorElement).style.transform = 'none'
            }}
          >
            All Posts →
          </Link>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {blogs.map(blog => (
            <Link key={blog.id} href={`/blog/${blog.slug}`} style={{ textDecoration: 'none' }}>
              <article style={{
                background: '#ffffff', borderRadius: 18, overflow: 'hidden',
                border: '1px solid rgba(100,149,237,0.18)',
                boxShadow: '0 2px 12px rgba(15,31,64,0.06)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                display: 'flex', flexDirection: 'column', height: '100%',
              }}
                className="card-hover"
              >
                {/* Cover */}
                <div style={{ aspectRatio: '16/9', overflow: 'hidden', background: '#dce8ff' }}>
                  {blog.cover_image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={blog.cover_image} alt={blog.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                    />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, opacity: 0.4 }}>
                      ⚖
                    </div>
                  )}
                </div>

                {/* Body */}
                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: '#7a8a6a', marginBottom: 10, textTransform: 'uppercase' }}>
                    {formatDate(blog.created_at)}
                  </p>
                  <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 20, fontWeight: 700, color: '#0f1f40', lineHeight: 1.35, marginBottom: 10 }}>
                    {blog.title}
                  </h3>
                  {blog.excerpt && (
                    <p style={{
                      color: '#6b7280', fontSize: 14, lineHeight: 1.65,
                      marginBottom: 16, flex: 1,
                      display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                    }}>
                      {blog.excerpt}
                    </p>
                  )}
                  <span style={{ color: '#c9a227', fontWeight: 700, fontSize: 13 }}>
                    Read Article →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
