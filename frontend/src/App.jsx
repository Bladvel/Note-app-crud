import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ActiveNotes from './pages/ActiveNotes';
import ArchivedNotes from './pages/ArchivedNotes';

export default function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Active Notes</Link> | <Link to="/archived">Archived Notes</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ActiveNotes />} />
        <Route path="/archived" element={<ArchivedNotes />} />
      </Routes>
    </Router>
  );
}
