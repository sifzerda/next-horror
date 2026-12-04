export default function CommentList({ comments }) {
  return (
    <div className="space-y-4 mt-6">
      <h2 className="text-xl font-semibold">Comments</h2>
      {comments.length === 0 && <p>No comments yet.</p>}
      {comments.map((comment) => (
        <div key={comment.id} className="border p-4 rounded shadow-sm bg-gray-900 text-white">
          <div className="flex justify-between text-sm text-minty font-source-code-pro mb-2">
            <span>{comment.user?.username || 'Anonymous'}</span>
            <span>{new Date(comment.createdAt).toLocaleString()}</span>

          </div>
          <p className="text-white">{comment.content}</p>
        </div>
      ))}
    </div>
  );
}
