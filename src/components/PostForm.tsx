import { useState } from 'react';
import { Post } from '../types/Post';

interface Props {
  initialData?: Post;
  onSubmit: (post: Post) => void;
  onCancel: () => void;
}

export default function PostForm({ initialData, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [author, setAuthor] = useState(initialData?.author || '');
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [category, setCategory] = useState(initialData?.category || 'Công nghệ');

  const handleSubmit = () => {
    if (title.length < 10 || author.length < 3 || content.length < 50) {
      alert('Vui lòng nhập đúng định dạng!');
      return;
    }

    const newPost: Post = {
      id: initialData?.id || Date.now(),
      title,
      author,
      thumbnail,
      content,
      category,
      createdAt: initialData?.createdAt || new Date().toISOString().split('T')[0],
    };

    onSubmit(newPost);
  };

  return (
    <div>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Tiêu đề" />
      <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Tác giả" />
      <input value={thumbnail} onChange={e => setThumbnail(e.target.value)} placeholder="URL ảnh" />
      <textarea rows={10} value={content} onChange={e => setContent(e.target.value)} placeholder="Nội dung" />
      <select value={category} onChange={e => setCategory(e.target.value as Post['category'])}>
        <option>Công nghệ</option>
        <option>Du lịch</option>
        <option>Ẩm thực</option>
        <option>Đời sống</option>
        <option>Khác</option>
      </select>
      <br />
      <button onClick={handleSubmit}>Đăng bài</button>
      <button onClick={onCancel}>Hủy</button>
    </div>
  );
}