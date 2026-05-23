import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { FaNewspaper, FaLandmark, FaFutbol, FaGraduationCap, FaBriefcase, FaFilm, FaHeartbeat, FaCalendarAlt, FaBell, FaSuitcase, FaCloudSun, FaChevronDown } from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = () => {
  const [location, setLocation] = useLocation();
  const [expandedCategories, setExpandedCategories] = useState(false);

  const isActive = (path) => {
    return location === path;
  };

  const mainMenuItems = [
    { id: 1, label: 'Home', path: '/', icon: FaNewspaper },
    { id: 2, label: 'Local News', path: '/local-news', icon: FaNewspaper },
  ];

  const categoryItems = [
    { id: 1, label: 'Local Newspaper', path: '/local-news', icon: FaNewspaper },
    { id: 3, label: 'Politics', path: '/category/politics', icon: FaLandmark },
    { id: 4, label: 'Sports', path: '/category/sports', icon: FaFutbol },
    { id: 5, label: 'Education', path: '/category/education', icon: FaGraduationCap },
    { id: 6, label: 'Business', path: '/category/business', icon: FaBriefcase },
    { id: 7, label: 'Entertainment', path: '/category/entertainment', icon: FaFilm },
    { id: 8, label: 'Health', path: '/category/health', icon: FaHeartbeat },
    { id: 9, label: 'Events', path: '/category/events', icon: FaCalendarAlt },
    { id: 10, label: 'Notices', path: '/category/notices', icon: FaBell },
    { id: 11, label: 'Jobs', path: '/category/jobs', icon: FaSuitcase },
    { id: 12, label: 'Weather', path: '/category/weather', icon: FaCloudSun },
  ];

  const handleNavigate = (path) => {
    setLocation(path);
  };

  const handleCategoriesToggle = () => {
    setExpandedCategories(!expandedCategories);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Menu</h2>
      </div>
      <nav className="sidebar-nav">
        {/* Main Menu Items */}
        {mainMenuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`sidebar-item ${isActive(item.path) ? 'active' : ''}`}
              onClick={() => handleNavigate(item.path)}
            >
              <Icon className="sidebar-icon" />
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Categories Expandable */}
        <button
          className={`sidebar-item categories-toggle ${expandedCategories ? 'expanded' : ''}`}
          onClick={handleCategoriesToggle}
        >
          <FaNewspaper className="sidebar-icon" />
          <span>Categories</span>
          <FaChevronDown className="chevron-icon" />
        </button>

        {/* Categories Submenu */}
        {expandedCategories && (
          <div className="categories-submenu">
            {categoryItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`sidebar-item submenu-item ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => handleNavigate(item.path)}
                >
                  <Icon className="sidebar-icon submenu-icon" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
