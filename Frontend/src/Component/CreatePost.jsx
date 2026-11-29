import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { createPosts } from '../Api/createPosts.js'

export function CreatePost({ onCancel }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [contents, setContents] = useState('')
  const queryClient = useQueryClient()
  const createPostMutation = useMutation({
    mutationFn: createPosts,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      setTitle(''); setAuthor(''); setContents('')
      onCancel?.()
    },
  })
  const handleSubmit = (e) => {
    e.preventDefault()
    createPostMutation.mutate({ title, author, contents })
  }

  return <form className="compose-card" onSubmit={handleSubmit}>
    <div className="compose-heading"><div><span className="eyebrow">YOUR NEXT LITTLE NOTE</span><h2>Write a story</h2></div><span className="compose-icon">✎</span></div>
    <label className="field-label" htmlFor="create-title">Give your story a title <span>Required</span></label>
    <input className="field-input title-input" type="text" id="create-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="A title that feels like you…" required />
    <div className="form-grid"><div><label className="field-label" htmlFor="create-author">Your name <span>Optional</span></label><input className="field-input" type="text" id="create-author" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="How should we call you?" /></div><div><label className="field-label" htmlFor="create-mood">A little note</label><div className="mood-note">☁ &nbsp; Take your time. This space is yours.</div></div></div>
    <label className="field-label" htmlFor="create-content">The good stuff</label>
    <textarea className="field-input story-input" id="create-content" value={contents} onChange={(e) => setContents(e.target.value)} placeholder="Start anywhere…" />
    <div className="compose-foot"><span>{contents.trim() ? contents.trim().split(/\s+/).length : 0} words <span className="foot-divider">·</span> A blank page is full of possibility</span><div className="compose-actions"><button type="button" className="button button-quiet" onClick={onCancel}>Cancel</button><button className="button button-primary" type="submit" disabled={!title.trim() || createPostMutation.isPending}>{createPostMutation.isPending ? 'Saving…' : 'Share your story'} <span>↗</span></button></div></div>
    {createPostMutation.isError && <p className="form-message error-state">Couldn’t publish your story: {createPostMutation.error.message}</p>}
  </form>
}
