import PropTypes from 'prop-types'
import { Post } from './Post.jsx'

export function PostList({ posts = [], onWrite }) {
  if (!posts.length) return <div className="empty-state"><span className="empty-flower">✿</span><h3>No stories just yet</h3><p>Be the first to leave a little something here.</p><button className="button button-primary" onClick={onWrite}>Write the first story <span>↗</span></button></div>
  return <div className="post-grid">{posts.map((post, index) => <Post {...post} key={post._id} index={index} />)}</div>
}

PostList.propTypes = { posts: PropTypes.arrayOf(PropTypes.shape(Post.propTypes)).isRequired, onWrite: PropTypes.func }
