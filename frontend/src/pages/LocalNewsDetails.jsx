import React, { useState, useEffect } from 'react';
import { useLocation, useRoute } from 'wouter';
import { ThumbsUp, MessageCircle, Share2, Bookmark, X, Eye } from 'lucide-react';
import './LocalNewsDetails.css';

const LocalNewsDetails = () => {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute('/article/:id');
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [userId, setUserId] = useState(null);

  // Generate or retrieve user ID
  useEffect(() => {
    let id = localStorage.getItem('chapagaun_user_id');
    if (!id) {
      id = 'user_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('chapagaun_user_id', id);
    }
    setUserId(id);
  }, []);

  // Fetch article data
  const fetchArticle = (articleId) => {
    fetch(`http://localhost:8000/api/newspapers/${articleId}/`)
      .then(res => res.json())
      .then(data => {
        setArticle(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching article:', err);
        setLoading(false);
      });
  };

  // Fetch specific article from backend using ID from URL
  useEffect(() => {
    if (params && params.id) {
      fetchArticle(params.id);
    } else {
      // Fallback: fetch first local news article (for /local-news route)
      fetch('http://localhost:8000/api/newspapers/local_news/')
        .then(res => res.json())
        .then(data => {
          if (data.length > 0) {
            setArticle(data[0]);
          }
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching article:', err);
          setLoading(false);
        });
    }
  }, [params]);

  const handleLike = async () => {
    if (!article || !userId) return;
    
    try {
      const response = await fetch(`http://localhost:8000/api/newspapers/${article.id}/like/?user_id=${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setIsLiked(data.status === 'liked');
        // Refresh article to get updated count
        fetchArticle(article.id);
      }
    } catch (err) {
      console.error('Error liking article:', err);
    }
  };

  const handleComment = async () => {
    if (!article || !userId) return;
    
    try {
      const response = await fetch(`http://localhost:8000/api/newspapers/${article.id}/comment/?user_id=${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        // Refresh article to get updated comment count
        fetchArticle(article.id);
      }
    } catch (err) {
      console.error('Error commenting on article:', err);
    }
  };

  const handleShare = async () => {
    if (!article || !userId) return;
    
    try {
      const response = await fetch(`http://localhost:8000/api/newspapers/${article.id}/share/?user_id=${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        // Refresh article to get updated share count
        fetchArticle(article.id);
      }
    } catch (err) {
      console.error('Error sharing article:', err);
    }
  };

  const handleClose = () => {
    setLocation('/');
  };

  const relatedNews = [
    {
      id: 1,
      title: 'Chapagaun Jatra 2081 preparation updates',
      date: 'May 10, 2025',
      image: 'https://images.unsplash.com/photo-1596176684193-b3556efa60f0?w=200&h=150&fit=crop',
    },
  ];

  if (loading) {
    return <div className="local-news-details"><p>Loading...</p></div>;
  }

  if (!article) {
    return <div className="local-news-details"><p>Article not found</p></div>;
  }

  return (
    <div className="local-news-details">
      <div className="details-container">
        {/* Breadcrumb and Close Button */}
        <div className="breadcrumb-section">
          <div className="breadcrumb">
            <span onClick={() => setLocation('/')} className="breadcrumb-link">Home</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span onClick={() => setLocation('/category/local-news')} className="breadcrumb-link">Local News</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span className="breadcrumb-current">{article.title}</span>
          </div>
          <button className="close-button" onClick={handleClose} aria-label="Close">
            <X size={24} />
          </button>
        </div>

        {/* Main Content */}
        <div className="content-wrapper">
          {/* Left Column - Article */}
          <div className="article-section">
            {/* Article Header */}
            <h1 className="article-title">{article.title}</h1>

            {/* Meta Information */}
            <div className="article-meta">
              <div className="meta-item">
                <span className="meta-icon">👤</span>
                <span className="meta-text">{article.author}</span>
              </div>
              <div className="meta-item">
                <span className="meta-text">May 10, 2025</span>
              </div>
              <div className="meta-item">
                <span className="meta-text">{article.published_date}</span>
              </div>
              <div className="meta-item">
                <Eye size={16} className="meta-icon-eye" />
                <span className="meta-text">{article.views}k views</span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="featured-image-container">
              <img
                src={article.featured_image}
                alt={article.title}
                className="featured-image"
              />
            </div>

            {/* Article Content */}
            <div className="article-content">
              <p className="article-paragraph">
                {article.description}
              </p>
            </div>

            {/* Action Bar */}
            <div className="action-bar">
              <button
                className={`action-button ${isLiked ? 'liked' : ''}`}
                onClick={handleLike}
              >
                <ThumbsUp size={18} />
                <span>Like {article.like}</span>
              </button>
              <button className="action-button" onClick={handleComment}>
                <MessageCircle size={18} />
                <span>Comment {article.comment}</span>
              </button>
              <button className="action-button" onClick={handleShare}>
                <Share2 size={18} />
                <span>Share {article.shares}</span>
              </button>
              <button
                className={`action-button ${bookmarked ? 'bookmarked' : ''}`}
                onClick={() => setBookmarked(!bookmarked)}
              >
                <Bookmark size={18} />
                <span>Bookmark</span>
              </button>
            </div>
          </div>

          {/* Right Column - Related News */}
          <div className="related-news-section">
            <h3 className="related-news-title">Related News</h3>
            <div className="related-news-list">
              {relatedNews.map((news) => (
                <div
                  key={news.id}
                  className="related-news-card"
                  onClick={() => setLocation('/')}
                >
                  <img
                    src={news.image}
                    alt={news.title}
                    className="related-news-thumbnail"
                  />
                  <div className="related-news-content">
                    <h4 className="related-news-item-title">{news.title}</h4>
                    <p className="related-news-date">{news.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalNewsDetails;
