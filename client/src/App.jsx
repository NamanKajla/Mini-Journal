import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Journal from './pages/Journal.jsx';
import EntryEditor from './pages/EntryEditor.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/editor/:id?" element={<EntryEditor />} />
      </Routes>
    </Router>
  );
}

export default App;
