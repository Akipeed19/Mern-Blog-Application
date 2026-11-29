import PropTypes from 'prop-types'

const palettes = ['peach', 'lavender', 'mint', 'butter']
const flourishes = ['✿', '☼', '✳', '❋']

export function Post({ title, contents, author, index = 0 }) {
  const color = palettes[index % palettes.length]
  return <article className={`story-card ${color}`}>
    <div className="story-card-top"><span className="story-flourish">{flourishes[index % flourishes.length]}</span><span className="story-date">A little moment</span></div>
    <h3>{title}</h3><p className="story-copy">{contents || 'A small thought, saved for a moment.'}</p>
    <div className="story-byline"><span className="author-avatar">{(author || 'A').trim().charAt(0).toUpperCase()}</span><span>Words by <strong>{author || 'A kind stranger'}</strong></span><span className="card-arrow">↗</span></div>
  </article>
}

Post.propTypes = { title: PropTypes.string.isRequired, contents: PropTypes.string, author: PropTypes.string, index: PropTypes.number }
