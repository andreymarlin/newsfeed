/*
    File: frontend/src/pages/NewsListPage.jsx
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 14.09.2025
    Description: A stateful React component that fetches and displays a list of news. It manages client-side
    controls for server-side pagination, page size, and sorting, re-fatching data via a parameterized API request.
*/


import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; 
import axios from 'axios';
import NewsCard from '../components/NewsCard';
import '../App.css';


const NewsListPage = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [ordering, setOrdering] = useState('-publish_date');
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchNews = async() => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({
          page: page,
          page_size: pageSize,
          ordering: ordering,
        });

        const response = await axios.get(`/api/news/?${params.toString()}`);

        setNews(response.data.results);
        setTotalPages(Math.ceil(response.data.count / pageSize));
      } catch (err) {
        setError('Не удалось загрузить новости. Убедитесь, что бэкенд запущен и доступен.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchNews();
  }, [page, pageSize, ordering]);

  const renderContent = () => {
    if (loading) {
      return <div className="loading-message">Загрузка новостей...</div>
    }

    if (error) {
      return <div className="error-message">{error}</div>
    }

    if (news.length === 0) {
      return (
        <p style={{ textAlign: 'center', color: '#777' }}>
          Новостей пока нет. Самое время начать публиковать!
        </p>
      );
    }

    return news.map(item => <NewsCard key={item.id} newsItem={item} />)
  };

  return (
    <>
      <header className="app-header">
        <h1>Лента новостей</h1>
        <Link to="/add" className="add-news-button">Опубликовать новость</Link>
      </header>

      <div className='filters-bar'>
        <div className='filter-group'>
          <label htmlFor="pageSize">Отображать новостей на одной странице:</label>
          <select
            id="pageSize"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>
        <div className='filter-group'>
          <label htmlFor="ordering">Сортировка:</label>
          <select
            id="ordering"
            value={ordering}
            onChange={(e) => {
              setOrdering(e.target.value);
              setPage(1);
            }}
          >
            <option value="-publish_date">Сначала новые</option>
            <option value="publish_date">Сначала старые</option>
          </select>
        </div>
      </div>

      <main className="news-list">
        {renderContent()}
      </main>

      <div className='pagination'>
        <button onClick={() => setPage(p => p - 1)} disabled={page <= 1}>
          &larr; Назад
        </button>
        <span>Страница {page} из {totalPages}</span>
        <button onClick={() => setPage(p => p + 1)} disabled={page >= totalPages}>
          Вперёд &rarr;
        </button>
      </div>
    </>
  );
}

export default NewsListPage;