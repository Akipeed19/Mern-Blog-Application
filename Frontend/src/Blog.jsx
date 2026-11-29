import './App.css'
import { CreatePost } from './Component/CreatePost.jsx'
import { PostList } from './Component/PostList.jsx'
import { useQuery } from '@tanstack/react-query'
import { getPosts } from './Api/posts.js'
import { useMemo, useState } from 'react'

export function Blog() {
  const [author, setAuthor] = useState('')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('descending')
  const [view, setView] = useState('home')
  const postsQuery = useQuery({
    queryKey: ['posts', { author, sortBy, sortOrder }],
    queryFn: () => getPosts({ author, sortBy, sortOrder }),
  })
  const posts = useMemo(() => (postsQuery.data || []).filter((post) =>
    `${post.title || ''} ${post.contents || ''} ${post.author || ''}`.toLowerCase().includes(search.toLowerCase())
  ), [postsQuery.data, search])

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => setView('home')} aria-label="Little Letters home">
          <span className="brand-mark">✳</span><span>little<span className="brand-light">letters</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={`nav-link ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}>Discover</button>
          <button className={`nav-link ${view === 'write' ? 'active' : ''}`} onClick={() => setView('write')}>Write a story</button>
        </nav>
        <label className="search-box"><span aria-hidden="true">⌕</span><input aria-label="Search stories" placeholder="Find a little inspiration..." value={search} onChange={(e) => setSearch(e.target.value)} /><kbd>⌘ K</kbd></label>
      </header>

      <main className="page-content" id="home">
        {view === 'home' ? <>
          <section className="welcome-card">
            <div className="welcome-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> A QUIETER CORNER OF THE INTERNET</span>
              <h1>Good things<br />begin with a <em>story.</em></h1>
              <p>A cozy little place for the thoughts, moments, and ideas you’d like to keep — and share.</p>
              <div className="welcome-actions"><button className="button button-primary" onClick={() => setView('write')}>＋ &nbsp;Write your story</button><a className="text-link" href="#stories">Wander through stories <span>↓</span></a></div>
            </div>
            <div className="welcome-art" aria-label="A sunny desk with books and a cup of tea" role="img">
              <div className="sun-disc" /><span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✳</span>
              <div className="plant"><i /><i /><i /><i /><b /></div>
              <div className="desk-books"><i /><i /><i /></div>
              <div className="tea-cup"><span>☼</span></div>
              <div className="open-book"><i /><i /><span>take your time</span></div>
              <span className="art-note">made for slow mornings</span>
            </div>
            <div className="welcome-stamp">a little<br />space to<br /><strong>be you</strong></div>
          </section>

          <section className="stories-section" id="stories">
            <div className="section-heading"><div><span className="eyebrow">THE COMMUNITY JOURNAL</span><h2>Stories to settle into</h2><p>Fresh thoughts from around our little corner.</p></div><div className="sort-control"><span>Sort by</span><select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort stories by"><option value="createdAt">Recently added</option><option value="updatedAt">Recently updated</option></select><button className="sort-direction" onClick={() => setSortOrder(sortOrder === 'descending' ? 'ascending' : 'descending')} aria-label={`Order ${sortOrder === 'descending' ? 'ascending' : 'descending'}`}>{sortOrder === 'descending' ? '↓' : '↑'}</button></div></div>
            <div className="filter-row"><span className="filter-label">Made by</span><input className="author-filter" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="anyone and everyone" aria-label="Filter by author" /><span className="story-count">{posts.length} {posts.length === 1 ? 'story' : 'stories'}</span></div>
            {postsQuery.isLoading && <div className="empty-state">Gathering the good stories…</div>}
            {postsQuery.isError && <div className="empty-state error-state">We couldn’t bring the stories in just now. {postsQuery.error.message}</div>}
            {postsQuery.isSuccess && <PostList posts={posts} onWrite={() => setView('write')} />}
          </section>
        </> : <section className="write-layout"><div className="write-intro"><button className="back-link" onClick={() => setView('home')}>← &nbsp;Back to stories</button><span className="eyebrow">A PAGE OF YOUR OWN</span><h1>Put it into<br /><em>words.</em></h1><p>No perfect opening needed. Just start where you are.</p><div className="write-decoration">✳</div></div><CreatePost onCancel={() => setView('home')} /></section>}
      </main>
      <footer className="site-footer"><span>✳ littleletters</span><span>Made for the things worth remembering.</span><span>Take what you need, leave a little kindness.</span></footer>
    </div>
  )
}
