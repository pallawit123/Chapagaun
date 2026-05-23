import React from 'react';
import { useLocation } from 'wouter';
import { FaNewspaper, FaLandmark, FaFutbol, FaGraduationCap, FaBriefcase, FaFilm, FaHeartbeat, FaCalendarAlt, FaBell, FaSuitcase, FaCloudSun, FaArrowRight } from 'react-icons/fa';
import './AllCategories.css';

const AllCategories = () => {
  const [, setLocation] = useLocation();

  const categories = [
    {
      id: 1,
      name: 'Local News',
      slug: 'local-news',
      description: 'Local updates and community news',
      count: 120,
      color: '#ef4444',
      icon: FaNewspaper,
    },
    {
      id: 2,
      name: 'Politics',
      slug: 'politics',
      description: 'Political news and updates',
      count: 80,
      color: '#2563eb',
      icon: FaLandmark,
    },
    {
      id: 3,
      name: 'Sports',
      slug: 'sports',
      description: 'Sports events and results',
      count: 95,
      color: '#f97316',
      icon: FaFutbol,
    },
    {
      id: 4,
      name: 'Education',
      slug: 'education',
      description: 'Education news and updates',
      count: 65,
      color: '#6366f1',
      icon: FaGraduationCap,
    },
    {
      id: 5,
      name: 'Business',
      slug: 'business',
      description: 'Business and economy news',
      count: 70,
      color: '#059669',
      icon: FaBriefcase,
    },
    {
      id: 6,
      name: 'Entertainment',
      slug: 'entertainment',
      description: 'Entertainment and lifestyle news',
      count: 60,
      color: '#dc2626',
      icon: FaFilm,
    },
    {
      id: 7,
      name: 'Health',
      slug: 'health',
      description: 'Health tips and news',
      count: 45,
      color: '#0891b2',
      icon: FaHeartbeat,
    },
    {
      id: 8,
      name: 'Events',
      slug: 'events',
      description: 'Upcoming events and programs',
      count: 55,
      color: '#84cc16',
      icon: FaCalendarAlt,
    },
    {
      id: 9,
      name: 'Notices',
      slug: 'notices',
      description: 'Official notices and announcements',
      count: 50,
      color: '#7c3aed',
      icon: FaBell,
    },
    {
      id: 10,
      name: 'Jobs',
      slug: 'jobs',
      description: 'Job vacancies and opportunities',
      count: 40,
      color: '#0284c7',
      icon: FaSuitcase,
    },
    {
      id: 11,
      name: 'Weather',
      slug: 'weather',
      description: 'Weather forecast and updates',
      count: 30,
      color: '#0ea5e9',
      icon: FaCloudSun,
    },
  ];

  const handleCategoryClick = (slug) => {
    setLocation(`/category/${slug}`);
  };

  return (
    <div className="all-categories">
      <div className="categories-header">
        <h1>All Categories</h1>
        <p>Browse all news categories</p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <div
              key={category.id}
              className="category-card"
              onClick={() => handleCategoryClick(category.slug)}
            >
              <div
                className="category-icon"
                style={{ backgroundColor: category.color }}
              >
                <Icon size={32} color="white" />
              </div>
              <h3 className="category-title">{category.name}</h3>
              <p className="category-description">{category.description}</p>
              <p className="category-count">{category.count} News</p>
            </div>
          );
        })}

        <div className="category-card view-all-card">
          <div className="view-all-content">
            <h3>View All</h3>
            <p>Browse all categories</p>
            <FaArrowRight size={24} className="view-all-arrow" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllCategories;
