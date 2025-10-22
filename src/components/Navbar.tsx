import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: 20, padding: 12, background: '#eee' }}>
      <NavLink to="/" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
        📝 Blog Manager
      </NavLink>
      <NavLink to="/create">
        <button>Viết bài</button>
      </NavLink>
    </nav>
  );
}