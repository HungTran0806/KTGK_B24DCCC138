import { Link } from 'react-router-dom';
import { Post } from '../types/Post';

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

export default function PostCard({ post, onDelete }: Props) {
  const handleDelete = () => {
    if (confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: 12 }}>
      <img src={post.thumbnail} alt={post.title} width="100%" height={180} />
      <h3>{post.title}</h3>
      <p><strong>{post.author}</strong> - {post.createdAt}</p>
      <p>{post.content.slice(0, 100)}...</p>
      <Link to={`/posts/${post.id}`}>Đọc thêm</Link> |{' '}
      <button onClick={handleDelete}>Xóa</button>
    </div>
  );
}