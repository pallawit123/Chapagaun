import React, { useState } from 'react';
import { FiX, FiUser, FiEye, FiHeart, FiMessageCircle, FiShare2, FiBookmark } from 'react-icons/fi';

export default function NewsArticleModal() {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const styles = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', sans-serif;
    }

    .modal-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #f0f2f5 0%, #e8ecf1 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .modal-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      max-width: 1000px;
      width: 100%;
      overflow: hidden;
    }

    .modal-header {
      padding: 20px 32px;
      border-bottom: 1px solid #f0f2f5;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .breadcrumb {
      font-size: 13px;
      color: #a0a9b8;
      font-weight: 500;
    }

    .breadcrumb span {
      margin: 0 6px;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 28px;
      color: #666;
      cursor: pointer;
      padding: 0;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      transition: all 0.2s;
    }

    .close-btn:hover {
      background: #f0f2f5;
      color: #333;
    }

    .modal-content {
      padding: 32px;
    }

    .article-title {
      font-size: 32px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 16px;
      line-height: 1.3;
    }

    .article-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      align-items: center;
      margin-bottom: 28px;
      font-size: 14px;
      color: #666;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .meta-item svg {
      width: 16px;
      height: 16px;
      color: #999;
    }

    .article-body {
      display: grid;
      grid-template-columns: 1fr 280px;
      gap: 28px;
      margin-bottom: 28px;
    }

    @media (max-width: 768px) {
      .article-body {
        grid-template-columns: 1fr;
      }

      .article-title {
        font-size: 24px;
      }

      .modal-content {
        padding: 20px;
      }

      .modal-header {
        padding: 16px 20px;
      }
    }

    .article-main {
      display: flex;
      flex-direction: column;
    }

    .featured-image {
      width: 100%;
      height: 340px;
      border-radius: 10px;
      object-fit: cover;
      margin-bottom: 20px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    }

    .article-text {
      font-size: 15px;
      line-height: 1.7;
      color: #555;
      text-align: justify;
    }

    .article-text p {
      margin-bottom: 16px;
    }

    .sidebar {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .sidebar-title {
      font-size: 18px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 4px;
    }

    .related-news-item {
      display: flex;
      gap: 12px;
      padding: 12px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
      background: #f9fafb;
    }

    .related-news-item:hover {
      background: #f0f2f5;
      transform: translateX(4px);
    }

    .related-image {
      width: 80px;
      height: 70px;
      border-radius: 6px;
      object-fit: cover;
      flex-shrink: 0;
    }

    .related-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .related-title {
      font-size: 13px;
      font-weight: 600;
      color: #1a1a1a;
      line-height: 1.4;
    }

    .related-date {
      font-size: 12px;
      color: #999;
    }

    .action-buttons {
      display: flex;
      gap: 28px;
      padding-top: 20px;
      border-top: 1px solid #f0f2f5;
    }

    .action-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      background: none;
      border: none;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      color: #666;
      transition: all 0.2s;
      padding: 8px 12px;
      border-radius: 6px;
    }

    .action-btn:hover {
      color: #1a1a1a;
      background: #f0f2f5;
    }

    .action-btn.active {
      color: #e74c3c;
    }

    .action-btn svg {
      width: 18px;
      height: 18px;
    }

    @media (max-width: 768px) {
      .action-buttons {
        gap: 16px;
        flex-wrap: wrap;
      }

      .featured-image {
        height: 220px;
      }

      .article-title {
        font-size: 22px;
        margin-bottom: 12px;
      }

      .modal-card {
        border-radius: 8px;
      }
    }
  `;

  const relatedNews = [
    {
      title: 'Chapagaun Jatra 2081 preparation updates',
      date: 'May 18, 2025',
      image: 'https://images.unsplash.com/photo-1596176684193-b3556efa60f0?w=200&h=150&fit=crop'
    },
    {
      title: 'Electricity Outage in Ward 12 Today',
      date: '1 day ago',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=200&h=150&fit=crop'
    },
    {
      title: 'New School Building Inaugurated in Chapagaun',
      date: 'May 16, 2025',
      image: 'https://images.unsplash.com/photo-1427504494785-cdcb58c00d2f?w=200&h=150&fit=crop'
    }
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="modal-container">
        <div className="modal-card">
          <div className="modal-header">
            <div className="breadcrumb">
              <span>Home</span>
              <span>&gt;</span>
              <span>Local News</span>
              <span>&gt;</span>
              <span>Road Expansion Work Begins in Chapagaun</span>
            </div>
            <button className="close-btn" onClick={() => window.history.back()}>
              <FiX />
            </button>
          </div>

          <div className="modal-content">
            <h1 className="article-title">Road Expansion Work Begins in Chapagaun</h1>

            <div className="article-meta">
              <div className="meta-item">
                <FiUser />
                <span>By Admin</span>
              </div>
              <div className="meta-item">
                <span>May 20, 2025</span>
              </div>
              <div className="meta-item">
                <span>2 hours ago</span>
              </div>
              <div className="meta-item">
                <FiEye />
                <span>13k views</span>
              </div>
            </div>

            <div className="article-body">
              <div className="article-main">
                <img
                  src="https://images.unsplash.com/photo-1548013146-72db4de1dcca?w=800&h=400&fit=crop"
                  alt="Road expansion work"
                  className="featured-image"
                />
                <div className="article-text">
                  <p>The road expansion work from Chapagaun Bus Park to Thankot has officially begun today. The project aims to reduce traffic congestion and improve road connectivity in the area.</p>
                  <p>This project is expected to benefit thousands of local residents and commuters by significantly reducing travel time and enhancing safety measures on this crucial transportation corridor.</p>
                </div>
              </div>

              <div className="sidebar">
                <div className="sidebar-title">Related News</div>
                {relatedNews.map((item, index) => (
                  <div key={index} className="related-news-item">
                    <img src={item.image} alt={item.title} className="related-image" />
                    <div className="related-info">
                      <div className="related-title">{item.title}</div>
                      <div className="related-date">{item.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="action-buttons">
              <button
                className={`action-btn ${liked ? 'active' : ''}`}
                onClick={() => setLiked(!liked)}
              >
                <FiHeart fill={liked ? 'currentColor' : 'none'} />
                <span>Like 120</span>
              </button>
              <button className="action-btn">
                <FiMessageCircle />
                <span>Comment 25</span>
              </button>
              <button className="action-btn">
                <FiShare2 />
                <span>Share</span>
              </button>
              <button
                className={`action-btn ${bookmarked ? 'active' : ''}`}
                onClick={() => setBookmarked(!bookmarked)}
              >
                <FiBookmark fill={bookmarked ? 'currentColor' : 'none'} />
                <span>Bookmark</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
