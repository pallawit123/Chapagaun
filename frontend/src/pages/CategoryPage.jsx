import React from 'react';
import { useLocation } from 'wouter';
import { FaEye } from 'react-icons/fa';
import './CategoryPage.css';
import WeatherPage from './WeatherPage';

const CategoryPage = () => {
  const [location, setLocation] = useLocation();
  const slug = location.split('/category/')[1];

  const categoriesData = {
    'local-news': {
      name: 'Local News',
      description: 'Stay updated with the latest local news from Chapagaun and surrounding areas',
      color: '#ef4444',
      bannerImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'Road Expansion Work Begins in Chapagaun',
          excerpt: 'The road expansion work from Chapagaun Bus Park to Thankot has officially begun today.',
          image: 'https://images.unsplash.com/photo-1548013146-72db4de1dcca?w=400&h=250&fit=crop',
          author: 'Admin',
          date: 'May 20, 2025',
          timeAgo: '2 hours ago',
          views: '13k',
        },
        {
          id: 2,
          title: 'Chapagaun Jatra 2081 Preparation Updates',
          excerpt: 'The annual Chapagaun Jatra festival is being organized with enhanced features this year.',
          image: 'https://images.unsplash.com/photo-1596176684193-b3556efa60f0?w=400&h=250&fit=crop',
          author: 'Admin',
          date: 'May 18, 2025',
          timeAgo: '1 day ago',
          views: '8.5k',
        },
        {
          id: 3,
          title: 'New Community Center Inaugurated',
          excerpt: 'A state-of-the-art community center has been inaugurated in the heart of Chapagaun.',
          image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=250&fit=crop',
          author: 'Admin',
          date: 'May 15, 2025',
          timeAgo: '3 days ago',
          views: '5.2k',
        },
        {
          id: 4,
          title: 'Local Market Development Project Approved',
          excerpt: 'The municipal council has approved the local market development project worth Rs 5 crore.',
          image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
          author: 'Admin',
          date: 'May 12, 2025',
          timeAgo: '1 week ago',
          views: '4.1k',
        },
      ],
    },
    'politics': {
      name: 'Politics',
      description: 'Latest political news, updates, and developments',
      color: '#2563eb',
      bannerImage: 'https://images.unsplash.com/photo-1516280318271-f4e055e7937e?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'Municipal Elections Announcement',
          excerpt: 'The Election Commission has announced the schedule for the upcoming municipal elections.',
          image: 'https://images.unsplash.com/photo-1526685267615-63aa42f51f30?w=400&h=250&fit=crop',
          author: 'Political Desk',
          date: 'May 19, 2025',
          timeAgo: '1 day ago',
          views: '12k',
        },
        {
          id: 2,
          title: 'Political Party Conference Held',
          excerpt: 'Major political parties met to discuss key development initiatives for the region.',
          image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
          author: 'Political Desk',
          date: 'May 17, 2025',
          timeAgo: '3 days ago',
          views: '7.8k',
        },
        {
          id: 3,
          title: 'Development Plan 2025-2030 Unveiled',
          excerpt: 'The government has unveiled its comprehensive development plan for the next five years.',
          image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=250&fit=crop',
          author: 'Political Desk',
          date: 'May 14, 2025',
          timeAgo: '1 week ago',
          views: '9.2k',
        },
        {
          id: 4,
          title: 'Infrastructure Funding Approved',
          excerpt: 'The council approved a new fund for improving local infrastructure projects.',
          image: 'https://images.unsplash.com/photo-1516280318271-f4e055e7937e?w=400&h=250&fit=crop',
          author: 'Political Desk',
          date: 'May 10, 2025',
          timeAgo: '2 weeks ago',
          views: '6.5k',
        },
      ],
    },
    'sports': {
      name: 'Sports',
      description: 'Sports events, results, and athlete interviews',
      color: '#f97316',
      bannerImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'Ward 12 Sports Tournament Results',
          excerpt: 'The inter-ward sports tournament concluded with exciting matches in multiple categories.',
          image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=250&fit=crop',
          author: 'Sports Editor',
          date: 'May 21, 2025',
          timeAgo: '1 day ago',
          views: '10.3k',
        },
        {
          id: 2,
          title: 'Young Athlete Wins National Championship',
          excerpt: 'A local athlete has won the national championship in their category.',
          image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=250&fit=crop',
          author: 'Sports Editor',
          date: 'May 18, 2025',
          timeAgo: '3 days ago',
          views: '8.7k',
        },
        {
          id: 3,
          title: 'Cricket League Starting Soon',
          excerpt: 'The annual cricket league is set to start next month with teams from various districts.',
          image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=250&fit=crop',
          author: 'Sports Editor',
          date: 'May 15, 2025',
          timeAgo: '1 week ago',
          views: '7.4k',
        },
        {
          id: 4,
          title: 'Football Academy Opens New Training Center',
          excerpt: 'A modern football training facility has been opened for aspiring young players.',
          image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=250&fit=crop',
          author: 'Sports Editor',
          date: 'May 12, 2025',
          timeAgo: '2 weeks ago',
          views: '5.9k',
        },
      ],
    },
    'education': {
      name: 'Education',
      description: 'Education news, school updates, and academic achievements',
      color: '#6366f1',
      bannerImage: 'https://images.unsplash.com/photo-1427504494785-cdcb58c00d2f?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'New School Building Inaugurated',
          excerpt: 'A state-of-the-art school building with modern facilities has been inaugurated.',
          image: 'https://images.unsplash.com/photo-1427504494785-cdcb58c00d2f?w=400&h=250&fit=crop',
          author: 'Education Desk',
          date: 'May 20, 2025',
          timeAgo: '1 day ago',
          views: '9.1k',
        },
        {
          id: 2,
          title: 'Board Exam Results Announced',
          excerpt: 'The SLC board examination results have been announced with improved pass rate.',
          image: 'https://images.unsplash.com/photo-1491841573634-28fb1bac5d5d?w=400&h=250&fit=crop',
          author: 'Education Desk',
          date: 'May 17, 2025',
          timeAgo: '4 days ago',
          views: '11.2k',
        },
        {
          id: 3,
          title: 'Scholarship Program for Merit Students',
          excerpt: 'A new scholarship program has been launched for academically excellent students.',
          image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop',
          author: 'Education Desk',
          date: 'May 14, 2025',
          timeAgo: '1 week ago',
          views: '7.6k',
        },
        {
          id: 4,
          title: 'Teacher Training Workshop Conducted',
          excerpt: 'A comprehensive training workshop for teachers on modern pedagogy was conducted.',
          image: 'https://images.unsplash.com/photo-1427504494785-cdcb58c00d2f?w=400&h=250&fit=crop',
          author: 'Education Desk',
          date: 'May 11, 2025',
          timeAgo: '2 weeks ago',
          views: '4.8k',
        },
      ],
    },
    'business': {
      name: 'Business',
      description: 'Business news, economy updates, and market trends',
      color: '#059669',
      bannerImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'New Business Park Opening Soon',
          excerpt: 'A modern business park with state-of-the-art facilities is set to open next month.',
          image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop',
          author: 'Business Editor',
          date: 'May 19, 2025',
          timeAgo: '2 days ago',
          views: '8.3k',
        },
        {
          id: 2,
          title: 'Local Entrepreneurs Win Business Award',
          excerpt: 'Three local entrepreneurs have been awarded for their innovative business initiatives.',
          image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
          author: 'Business Editor',
          date: 'May 16, 2025',
          timeAgo: '5 days ago',
          views: '6.9k',
        },
        {
          id: 3,
          title: 'Trade Fair Attracts Hundreds of Visitors',
          excerpt: 'The annual business and trade fair attracted record number of visitors this year.',
          image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop',
          author: 'Business Editor',
          date: 'May 13, 2025',
          timeAgo: '1 week ago',
          views: '7.2k',
        },
        {
          id: 4,
          title: 'Digital Payment Systems Expanding',
          excerpt: 'Digital payment infrastructure is rapidly expanding in the region.',
          image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
          author: 'Business Editor',
          date: 'May 9, 2025',
          timeAgo: '3 weeks ago',
          views: '5.5k',
        },
      ],
    },
    'entertainment': {
      name: 'Entertainment',
      description: 'Entertainment, movies, music, and lifestyle news',
      color: '#dc2626',
      bannerImage: 'https://images.unsplash.com/photo-1485579149c02-123dd979885f?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'Music Festival Scheduled for Summer',
          excerpt: 'A grand music festival featuring national and international artists is planned.',
          image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=400&h=250&fit=crop',
          author: 'Entertainment Desk',
          date: 'May 20, 2025',
          timeAgo: '1 day ago',
          views: '10.5k',
        },
        {
          id: 2,
          title: 'Local Film Screening and Q&A Session',
          excerpt: 'A popular local film director participated in a screening and discussion event.',
          image: 'https://images.unsplash.com/photo-1485579149c02-123dd979885f?w=400&h=250&fit=crop',
          author: 'Entertainment Desk',
          date: 'May 17, 2025',
          timeAgo: '4 days ago',
          views: '7.1k',
        },
        {
          id: 3,
          title: 'Art Exhibition Opens at Community Hall',
          excerpt: 'A contemporary art exhibition showcasing local artists has opened to the public.',
          image: 'https://images.unsplash.com/photo-1578322846266-c4b1a1cffed5?w=400&h=250&fit=crop',
          author: 'Entertainment Desk',
          date: 'May 14, 2025',
          timeAgo: '1 week ago',
          views: '6.3k',
        },
        {
          id: 4,
          title: 'Theater Group Performs Classic Drama',
          excerpt: 'A renowned theater group performed a classic drama that captivated the audience.',
          image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=400&h=250&fit=crop',
          author: 'Entertainment Desk',
          date: 'May 11, 2025',
          timeAgo: '2 weeks ago',
          views: '5.2k',
        },
      ],
    },
    'health': {
      name: 'Health',
      description: 'Health tips, medical news, and wellness updates',
      color: '#0891b2',
      bannerImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'Health Camp Organized for Residents',
          excerpt: 'A free health checkup camp was organized for local residents.',
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=250&fit=crop',
          author: 'Health Desk',
          date: 'May 19, 2025',
          timeAgo: '2 days ago',
          views: '8.9k',
        },
        {
          id: 2,
          title: 'New Medical Clinic Opens in Ward 12',
          excerpt: 'A new medical clinic with modern facilities has opened in the residential area.',
          image: 'https://images.unsplash.com/photo-1576091160399-1122a606f2dc?w=400&h=250&fit=crop',
          author: 'Health Desk',
          date: 'May 16, 2025',
          timeAgo: '5 days ago',
          views: '6.7k',
        },
        {
          id: 3,
          title: 'Fitness Workshop Series Begins',
          excerpt: 'A series of fitness and yoga workshops has been launched for community wellness.',
          image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=250&fit=crop',
          author: 'Health Desk',
          date: 'May 13, 2025',
          timeAgo: '1 week ago',
          views: '5.8k',
        },
        {
          id: 4,
          title: 'Vaccination Drive Concludes Successfully',
          excerpt: 'A large-scale vaccination drive concluded with over 5000 people vaccinated.',
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=250&fit=crop',
          author: 'Health Desk',
          date: 'May 10, 2025',
          timeAgo: '2 weeks ago',
          views: '7.3k',
        },
      ],
    },
    'events': {
      name: 'Events',
      description: 'Upcoming events, programs, and community activities',
      color: '#84cc16',
      bannerImage: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'Community Fest Scheduled for June',
          excerpt: 'A grand community festival is scheduled with food, music, and cultural programs.',
          image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400&h=250&fit=crop',
          author: 'Events Team',
          date: 'May 20, 2025',
          timeAgo: '1 day ago',
          views: '9.4k',
        },
        {
          id: 2,
          title: 'Workshop on Digital Skills Available',
          excerpt: 'Free workshops on digital skills are being conducted for all age groups.',
          image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
          author: 'Events Team',
          date: 'May 17, 2025',
          timeAgo: '4 days ago',
          views: '6.8k',
        },
        {
          id: 3,
          title: 'Environment Awareness Program Planned',
          excerpt: 'A community event focusing on environmental awareness and conservation.',
          image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=250&fit=crop',
          author: 'Events Team',
          date: 'May 14, 2025',
          timeAgo: '1 week ago',
          views: '7.1k',
        },
        {
          id: 4,
          title: 'Youth Empowerment Summit Registration Open',
          excerpt: 'Registration is now open for the annual youth empowerment summit.',
          image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400&h=250&fit=crop',
          author: 'Events Team',
          date: 'May 11, 2025',
          timeAgo: '2 weeks ago',
          views: '5.6k',
        },
      ],
    },
    'notices': {
      name: 'Notices',
      description: 'Official notices and announcements',
      color: '#7c3aed',
      bannerImage: 'https://images.unsplash.com/photo-1516979187457-635ffe35ebdb?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'Municipal Office Holiday Schedule',
          excerpt: 'The municipal office will remain closed on the following dates as per national holidays.',
          image: 'https://images.unsplash.com/photo-1516979187457-635ffe35ebdb?w=400&h=250&fit=crop',
          author: 'Admin',
          date: 'May 19, 2025',
          timeAgo: '2 days ago',
          views: '4.2k',
        },
        {
          id: 2,
          title: 'Property Tax Payment Deadline Extended',
          excerpt: 'The deadline for property tax payment has been extended to accommodate residents.',
          image: 'https://images.unsplash.com/photo-1516979187457-635ffe35ebdb?w=400&h=250&fit=crop',
          author: 'Admin',
          date: 'May 16, 2025',
          timeAgo: '5 days ago',
          views: '5.3k',
        },
        {
          id: 3,
          title: 'Road Maintenance Work Notice',
          excerpt: 'Road maintenance work will be conducted on specified roads. Please plan accordingly.',
          image: 'https://images.unsplash.com/photo-1516979187457-635ffe35ebdb?w=400&h=250&fit=crop',
          author: 'Admin',
          date: 'May 13, 2025',
          timeAgo: '1 week ago',
          views: '3.9k',
        },
        {
          id: 4,
          title: 'Water Supply Schedule Change',
          excerpt: 'There will be a change in the water supply schedule effective from next week.',
          image: 'https://images.unsplash.com/photo-1516979187457-635ffe35ebdb?w=400&h=250&fit=crop',
          author: 'Admin',
          date: 'May 10, 2025',
          timeAgo: '2 weeks ago',
          views: '4.7k',
        },
      ],
    },
    'jobs': {
      name: 'Jobs',
      description: 'Job vacancies and employment opportunities',
      color: '#0284c7',
      bannerImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'Hiring: Nurses for District Hospital',
          excerpt: 'The district hospital is hiring nurses for various departments. Apply now.',
          image: 'https://images.unsplash.com/photo-1576091160399-1122a606f2dc?w=400&h=250&fit=crop',
          author: 'HR Desk',
          date: 'May 20, 2025',
          timeAgo: '1 day ago',
          views: '8.1k',
        },
        {
          id: 2,
          title: 'Teachers Wanted for Community School',
          excerpt: 'Community school is recruiting teachers for primary and secondary sections.',
          image: 'https://images.unsplash.com/photo-1427504494785-cdcb58c00d2f?w=400&h=250&fit=crop',
          author: 'HR Desk',
          date: 'May 17, 2025',
          timeAgo: '4 days ago',
          views: '6.5k',
        },
        {
          id: 3,
          title: 'IT Support Staff Recruitment Open',
          excerpt: 'Positions available for IT support staff with relevant qualifications.',
          image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
          author: 'HR Desk',
          date: 'May 14, 2025',
          timeAgo: '1 week ago',
          views: '5.9k',
        },
        {
          id: 4,
          title: 'Construction Workers Needed',
          excerpt: 'Multiple positions for construction workers with experience. Contact for details.',
          image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop',
          author: 'HR Desk',
          date: 'May 11, 2025',
          timeAgo: '2 weeks ago',
          views: '4.3k',
        },
      ],
    },
    'weather': {
      name: 'Weather',
      description: 'Weather forecast and climate updates',
      color: '#0ea5e9',
      bannerImage: 'https://images.unsplash.com/photo-1513002749550-c59bbb0d0e4b?w=1200&h=400&fit=crop',
      articles: [
        {
          id: 1,
          title: 'Monsoon Season Forecast Released',
          excerpt: 'The meteorological department has released the monsoon forecast for the region.',
          image: 'https://images.unsplash.com/photo-1513002749550-c59bbb0d0e4b?w=400&h=250&fit=crop',
          author: 'Weather Desk',
          date: 'May 19, 2025',
          timeAgo: '2 days ago',
          views: '7.2k',
        },
        {
          id: 2,
          title: 'Temperature Alerts for Heat Wave',
          excerpt: 'Rising temperatures expected. Take precautions against heat-related illnesses.',
          image: 'https://images.unsplash.com/photo-1513002749550-c59bbb0d0e4b?w=400&h=250&fit=crop',
          author: 'Weather Desk',
          date: 'May 16, 2025',
          timeAgo: '5 days ago',
          views: '6.8k',
        },
        {
          id: 3,
          title: 'Rainfall Data Analysis Report',
          excerpt: 'Annual rainfall data shows significant variations across different areas.',
          image: 'https://images.unsplash.com/photo-1513002749550-c59bbb0d0e4b?w=400&h=250&fit=crop',
          author: 'Weather Desk',
          date: 'May 13, 2025',
          timeAgo: '1 week ago',
          views: '5.4k',
        },
        {
          id: 4,
          title: 'Climate Change Impact Study Findings',
          excerpt: 'Recent study highlights the impact of climate change on local weather patterns.',
          image: 'https://images.unsplash.com/photo-1513002749550-c59bbb0d0e4b?w=400&h=250&fit=crop',
          author: 'Weather Desk',
          date: 'May 10, 2025',
          timeAgo: '2 weeks ago',
          views: '7.9k',
        },
      ],
    },
  };

  const category = categoriesData[slug];

  if (slug === 'weather') {
    return <WeatherPage />;
  }

  if (!category) {
    return <div>Category not found</div>;
  }

  const trendingArticles = category.articles.slice(0, 3);
  const mainArticle = category.articles[0];
  const otherArticles = category.articles.slice(1);

  const otherCategories = Object.keys(categoriesData).filter((key) => key !== slug);

  return (
    <div className="category-page">
      <div
        className="category-banner"
        style={{ backgroundImage: `url(${category.bannerImage})` }}
      >
        <div className="category-banner-overlay">
          <h1 style={{ color: category.color }}>{category.name}</h1>
          <p>{category.description}</p>
        </div>
      </div>

      <div className="category-content">
        <div className="articles-main">
          <div className="main-article-card" onClick={() => setLocation(`/news/${mainArticle.id}`)}>
            <img src={mainArticle.image} alt={mainArticle.title} />
            <div className="main-article-content">
              <h2>{mainArticle.title}</h2>
              <p>{mainArticle.excerpt}</p>
              <div className="article-meta">
                <span>{mainArticle.author}</span>
                <span>{mainArticle.date}</span>
                <span><FaEye /> {mainArticle.views}</span>
              </div>
              <button style={{ backgroundColor: category.color }}>Read More</button>
            </div>
          </div>

          <div className="other-articles-grid">
            {otherArticles.map(article => (
              <div key={article.id} className="article-card" onClick={() => setLocation(`/news/${article.id}`)}>
                <img src={article.image} alt={article.title} />
                <div className="article-card-content">
                  <h3>{article.title}</h3>
                  <div className="article-meta">
                    <span>{article.author}</span>
                    <span>{article.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="trending-sidebar">
          <h2>Trending in {category.name}</h2>
          <ul>
            {trendingArticles.map((article, index) => (
              <li key={article.id}>
                <span className="trending-number">{index + 1}</span>
                <div>
                  <h3>{article.title}</h3>
                  <p>{article.timeAgo}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="other-categories-section">
        <h2>Other Categories</h2>
        <div className="other-categories-grid">
          {otherCategories.map((key) => (
            <div key={key} className="other-category-card">
              <h3>{categoriesData[key].name}</h3>
              <p>{categoriesData[key].description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
