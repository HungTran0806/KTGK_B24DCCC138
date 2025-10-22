import { Post } from '../types/Post';
import { useNavigate } from 'react-router-dom';

interface Props {
  post: Post;
}

export default function PostDetail({ post }: Props) {
  const navigate = useNavigate();

  return (
    <div>
      <h1>{post.title}</h1>
      <img src={post.thumbnail} alt={post.title} width="100%" />
      <p><strong>{post.author}</strong> - {post.createdAt}</p>
      <p><em>{post.category}</em></p>
      <p>{post.content}</p>
      <button onClick={() => navigate('/')}>Quay lại</button>
      <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
    </div>
  );
}