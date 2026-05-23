import { useEffect, useState } from 'react';
import NewsItem from "./NewsItem";

export default function LatestNewsList() {
  const [latestNews, setLatestNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/newspapers/')
      .then(res => res.json())
      .then(data => {
        // Map backend fields to frontend component fields
        const mappedData = data.map(item => ({
          id: item.id,
          title: item.title,
          imageUrl: item.featured_image,
          timeAgo: item.published_date,
          views: item.views,
        }));
        setLatestNews(mappedData);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching news:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div
      className="bg-white rounded-2xl p-4 flex flex-col h-full min-h-[320px]"
      style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}
    >
      <div className="flex items-center justify-between mb-1 flex-shrink-0">
        <h2 className="text-lg font-bold text-gray-900">Latest News</h2>
        <a href="#" className="text-red-600 text-sm font-medium hover:underline">
          View all
        </a>
      </div>
      <div className="flex-1 overflow-y-auto pr-1 -mr-1">
        {latestNews.map((item) => (
          <NewsItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}
