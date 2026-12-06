import { useState } from 'react';
import { ThumbsUp, MessageSquare, Plus, Send } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useFarm } from '../context/FarmContext';
import { INITIAL_COMMUNITY_POSTS } from '../data/agriData';

const CATEGORIES = ['All', 'Crop Protection', 'Soil & Irrigation', 'Market & Schemes', 'General Question'];

export function CommunityPage() {
  const { farmProfile } = useFarm();
  const [posts, setPosts] = useLocalStorage('agrismart_community_posts', INITIAL_COMMUNITY_POSTS);
  const [category, setCategory] = useState('All');
  const [newPost, setNewPost] = useState({ title: '', category: 'General Question', body: '' });
  const [commentInputs, setCommentInputs] = useState({});
  const [error, setError] = useState('');

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.body.trim()) {
      setError('Please enter a post title and message.');
      return;
    }
    setError('');
    setPosts((prev) => [
      {
        id: `post-${Date.now()}`,
        author: farmProfile.farmerName || 'Farmer',
        location: farmProfile.location || 'India',
        category: newPost.category,
        title: newPost.title.trim(),
        body: newPost.body.trim(),
        likes: 0,
        likedByUser: false,
        createdAt: 'Just now',
        comments: [],
      },
      ...prev,
    ]);
    setNewPost({ title: '', category: 'General Question', body: '' });
  };

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, likedByUser: !p.likedByUser, likes: p.likedByUser ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const addComment = (postId) => {
    const text = (commentInputs[postId] || '').trim();
    if (!text) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: `c-${Date.now()}`, author: farmProfile.farmerName || 'Farmer', text },
              ],
            }
          : p
      )
    );
    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
  };

  const filtered = posts.filter((p) => category === 'All' || p.category === category);

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">LOCALSTORAGE DEMO FORUM</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Farmer Community</h1>
          <p className="page-subtitle">
            Share field experiences, ask farming questions, like helpful insights, and reply to fellow growers.
          </p>
        </div>
      </div>

      <DemoNotice
        variant="info"
        badge="LOCAL DEMO COMMUNITY"
        title="Stored Locally in Browser"
        message="Posts, likes, and comments are saved in your browser's LocalStorage for demonstration."
      />

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <form className="card" onSubmit={handleCreatePost}>
          <h2 className="card-title" style={{ marginBottom: 14 }}>Create Discussion Post</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input
                className="form-input"
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                placeholder="Ask a question or share a field tip..."
              />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={newPost.category} onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}>
                {CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Details *</label>
              <textarea
                className="form-textarea"
                value={newPost.body}
                onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
                placeholder="Write your question, crop stage, or experience..."
              />
            </div>
          </div>
          {error && <div className="form-error" style={{ marginTop: 8 }}>{error}</div>}
          <button type="submit" className="btn btn-primary" style={{ marginTop: 14 }}>
            <Plus size={16} /> Publish Post
          </button>
        </form>

        <div>
          <div className="pill-row" style={{ marginBottom: 14 }}>
            {CATEGORIES.map((cat) => (
              <button key={cat} type="button" className={`pill ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {filtered.map((post) => (
              <div key={post.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="badge badge-info">{post.category}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{post.createdAt}</span>
                </div>
                <h3 style={{ fontSize: '1.08rem', marginTop: 10 }}>{post.title}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 3 }}>
                  By {post.author} • {post.location}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 10 }}>{post.body}</p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14 }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${post.likedByUser ? 'btn-lime' : 'btn-outline'}`}
                    onClick={() => toggleLike(post.id)}
                  >
                    <ThumbsUp size={14} /> {post.likes}
                  </button>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <MessageSquare size={14} /> {post.comments.length} Comments
                  </span>
                </div>

                {post.comments.length > 0 && (
                  <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {post.comments.map((c) => (
                      <div key={c.id} style={{ padding: '8px 12px', borderRadius: 10, background: 'var(--bg-surface-muted)', fontSize: '0.84rem' }}>
                        <strong>{c.author}:</strong> {c.text}
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <input
                    className="form-input"
                    value={commentInputs[post.id] || ''}
                    onChange={(e) => setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))}
                    placeholder="Write a helpful reply..."
                  />
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => addComment(post.id)}>
                    <Send size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
