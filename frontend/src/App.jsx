/*
    File: frontend/src/App.jsx
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 14.09.2025
    Description: A central router for an App. It uses react-router-dim to handle client-side
    routing, mapping the / and /add paths to the NewsListPage and AddNewsPage respectively
*/


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NewsListPage from './pages/NewsListPage';
import AddNewsPage from './pages/AddNewsPage';
import './App.css';


function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<NewsListPage />} />
          <Route path="/add" element={<AddNewsPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;