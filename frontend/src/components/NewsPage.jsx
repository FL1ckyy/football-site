import { useEffect, useState } from 'react';
import './NewsPage.css';

function NewsPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    // Запрос через прокси на /api/news
    fetch('/api/news')
      .then(res => {
        if (!res.ok) throw new Error('Ошибка загрузки новостей');
        return res.json();
      })
      .then(data => {
        setNews(data);
        setLoading(false);
        // Инициализируем пустые комментарии для каждой новости
        const initialComments = {};
        data.forEach(item => {
          initialComments[item.id] = [];
        });
        setComments(initialComments);
      })
      .catch(err => {
        console.error('Ошибка:', err);
        setLoading(false);
      });
  }, []);

  const handleAddComment = (newsId) => {
    if (!newComment.trim()) return;
    
    const updatedComments = {
      ...comments,
      [newsId]: [...comments[newsId], {
        id: Date.now(),
        text: newComment,
        author: 'Пользователь',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]
    };
    
    setComments(updatedComments);
    setNewComment('');
  };

  return (
    <div className="news-container">
      <h1>Футбольные Новости</h1>
      <p className="news-subtitle">Самые свежие события сезона 2025/26</p>
      
      {loading ? (
        <div className="loading">Загрузка новостей...</div>
      ) : (
        <div className="news-list">
          {news.map(item => (
            <article key={item.id} className="news-card">
              <div className="news-header">
                <h2 className="news-title">{item.title}</h2>
                <span className="news-date">{item.date}</span>
              </div>
              <div className="news-content">
                <p>{item.content}</p>
              </div>
              
              {/* Секция комментариев */}
              <div className="comments-section">
                <h3>Комментарии ({comments[item.id]?.length || 0})</h3>
                
                {/* Форма добавления комментария */}
                <div className="comment-form">
                  <textarea
                    placeholder="Оставьте ваш комментарий..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows="3"
                  />
                  <button 
                    onClick={() => handleAddComment(item.id)}
                    className="comment-btn"
                  >
                    Добавить комментарий
                  </button>
                </div>
                
                {/* Список комментариев */}
                <div className="comments-list">
                  {comments[item.id]?.map(comment => (
                    <div key={comment.id} className="comment-item">
                      <div className="comment-header">
                        <strong>{comment.author}</strong>
                        <span className="comment-time">{comment.time}</span>
                      </div>
                      <p className="comment-text">{comment.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default NewsPage;
