export default function CommentList({ comments }) {
  return (
    <div className="space-y-4 mt-6">
      <h2 className="text-xl font-semibold">Comments</h2>
      {comments.length === 0 && <p>No comments yet.</p>}
      {comments.map((comment) => (
        <div key={comment.id} className="comment-card">
          <div className="comment-meta">
            <span>{comment.user?.username || 'Anonymous'}</span>
            <span>{new Date(comment.createdAt).toLocaleString()}</span>

          </div>
          <p className="comment-text">{comment.content}</p>
        </div>
      ))}
    </div>
  );
}
