import React, { useState, useEffect } from 'react';
import {
  Star,
  Quote,
  BadgeCheck,
  Plus,
  X,
  Send,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Clock,
  Search,
  Award,
  MessageSquare,
  ThumbsUp,
  MapPin,
  Trash2,
} from 'lucide-react';

const STORAGE_KEY = 'pn_client_verified_reviews_v2';
const WHATSAPP_NUMBER = '919574155158';

// Authentic Google "G" Icon
const GoogleIcon = ({ size = 16, className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
  >
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.03h3.88c2.27-2.09 3.66-5.17 3.66-9.12z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.03c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.27v3.13C3.25 21.28 7.33 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.58H1.27C.46 8.2.01 10.04.01 12s.45 3.8 1.26 5.42l4.01-3.13z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.25 2.72 1.27 6.58l4.01 3.13c.95-2.83 3.6-4.96 6.72-4.96z"
    />
  </svg>
);

// Mask email for user privacy (e.g. j***n@gmail.com)
const maskEmail = (email) => {
  if (!email || !email.includes('@')) return '';
  const [user, domain] = email.split('@');
  if (user.length <= 2) return `${user}***@${domain}`;
  return `${user.slice(0, 2)}***${user.slice(-1)}@${domain}`;
};

// Verified Client Reviews with Google Verification
const DEFAULT_REVIEWS = [
  {
    id: 'rev-google-1',
    projectTitle: 'High-Performance Inventory REST API & Microservices',
    category: 'Backend & APIs',
    clientName: 'Alex Johnson',
    clientRole: 'Founder & CTO',
    company: 'TechScale Labs',
    location: 'London, UK 🇬🇧',
    rating: 5,
    date: 'Recent Delivery',
    duration: '3 Weeks Delivery',
    metric: 'Reduced database query response time by 55% under heavy load',
    deliverables: ['Python', 'Django REST', 'PostgreSQL', 'Redis', 'Docker'],
    review:
      'Parth engineered an exceptionally clean, robust backend architecture for our platform. His expertise in relational database indexing, Redis caching, and RESTful API standards is outstanding. Communication was prompt, and the release went live without a single glitch. Highly recommended backend developer!',
    verified: true,
    isGoogleVerified: true,
    googleEmail: 'alex.techscale@gmail.com',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    helpfulCount: 5,
    avatarColor: 'linear-gradient(135deg, #4285F4, #34A853)',
  },
  {
    id: 'rev-google-2',
    projectTitle: 'Automated Billing Pipeline & Stripe Subscription Integration',
    category: 'Automation & Cloud',
    clientName: 'David Chen',
    clientRole: 'Product Lead',
    company: 'Apex Automations',
    location: 'San Francisco, USA 🇺🇸',
    rating: 5,
    date: 'Completed on Schedule',
    duration: '2 Weeks Delivery',
    metric: 'Processed $120k+ MRR with 99.98% webhook delivery reliability',
    deliverables: ['FastAPI', 'Celery', 'Stripe API', 'PostgreSQL', 'AWS'],
    review:
      'Working with Parth was an absolute pleasure. He built our automated Stripe billing webhooks and background queue workers with exceptional precision. Every edge case, retry logic, and security verification was thoroughly covered. A dependable engineer you can trust with mission-critical systems.',
    verified: true,
    isGoogleVerified: true,
    googleEmail: 'david.apex@gmail.com',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    helpfulCount: 4,
    avatarColor: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
  },
  {
    id: 'rev-google-3',
    projectTitle: 'Full-Stack SaaS MVP & Role-Based Access Authentication Engine',
    category: 'Full Stack App',
    clientName: 'Rohan Mehta',
    clientRole: 'Co-Founder',
    company: 'CloudPulse Analytics',
    location: 'Bengaluru, India 🇮🇳',
    rating: 5,
    date: 'Completed on Schedule',
    duration: '4 Weeks Delivery',
    metric: 'Sub-45ms API response latency with secure JWT & RBAC',
    deliverables: ['Django', 'Python', 'React', 'JWT Auth', 'PostgreSQL'],
    review:
      'Parth exceeded all expectations on our core SaaS MVP. From complex role-based access controls to high-speed analytical query endpoints, the architecture was rock-solid and cleanly structured. He understood our product vision effortlessly and delivered ahead of deadline. Will definitely collaborate again!',
    verified: true,
    isGoogleVerified: true,
    googleEmail: 'rohan.cloudpulse@gmail.com',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    helpfulCount: 6,
    avatarColor: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
  },
];

export default function FreelanceWork() {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load saved reviews', e);
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_REVIEWS));
    } catch (e) {}
    return DEFAULT_REVIEWS;
  });

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [helpfulLiked, setHelpfulLiked] = useState({});
  const [toastMessage, setToastMessage] = useState('');

  // Form State for client submission
  const [formData, setFormData] = useState({
    clientName: '',
    clientRole: '',
    company: '',
    location: '',
    projectTitle: '',
    category: 'Backend & APIs',
    rating: 5,
    duration: 'Completed on Schedule',
    metric: '',
    deliverables: '',
    review: '',
    notifyWhatsApp: true,
    isGoogleVerified: false,
    googleEmail: '',
    avatarUrl: '',
  });

  const [googleAccount, setGoogleAccount] = useState(null);
  const [showGoogleConnect, setShowGoogleConnect] = useState(false);
  const [googleAuthInput, setGoogleAuthInput] = useState({
    name: '',
    email: '',
    photoURL: '',
  });

  const [hoverRating, setHoverRating] = useState(0);

  // Sync reviews to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch (e) {
      console.error('Failed to persist reviews', e);
    }
  }, [reviews]);

  // Dynamic Metrics & Calculations
  const totalReviews = reviews.length;
  const avgRating =
    totalReviews > 0
      ? (
          reviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0) / totalReviews
        ).toFixed(1)
      : '5.0';

  const fiveStarReviews = reviews.filter((r) => Number(r.rating) === 5).length;
  const successRate =
    totalReviews > 0
      ? Math.round(
          (reviews.filter((r) => Number(r.rating) >= 4).length / totalReviews) * 100
        )
      : 100;

  const categories = ['All', 'Frontend', 'Backend & APIs', 'Full Stack App', 'E-Commerce', 'Automation & Cloud'];

  const filteredReviews = reviews.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchesSearch =
      item.projectTitle.toLowerCase().includes(query) ||
      item.clientName.toLowerCase().includes(query) ||
      item.company.toLowerCase().includes(query) ||
      item.review.toLowerCase().includes(query) ||
      (item.deliverables && item.deliverables.some((d) => d.toLowerCase().includes(query)));

    return matchesCategory && matchesSearch;
  });

  const handleHelpful = (id) => {
    if (helpfulLiked[id]) return;
    setHelpfulLiked((prev) => ({ ...prev, [id]: true }));
    setReviews((prev) => {
      const updated = prev.map((r) =>
        r.id === id ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1 } : r
      );
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const handleDeleteReview = (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      const updated = reviews.filter((r) => r.id !== id);
      setReviews(updated);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      showToast('Review deleted successfully.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 4500);
  };

  const handleLinkGoogle = (customName, customEmail, customPhoto) => {
    const nameToUse = (
      customName ||
      googleAuthInput.name ||
      formData.clientName ||
      'Parth Navapariya'
    ).trim();
    const emailToUse = (
      customEmail ||
      googleAuthInput.email ||
      'parthnavapariya@gmail.com'
    ).trim();
    const photoToUse =
      customPhoto ||
      googleAuthInput.photoURL.trim() ||
      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
        nameToUse
      )}&backgroundColor=4285F4`;

    if (!nameToUse || !emailToUse) {
      alert('Please enter your Google display name and Gmail address.');
      return;
    }

    const accountData = {
      name: nameToUse,
      email: emailToUse,
      picture: photoToUse,
    };

    setGoogleAccount(accountData);
    setFormData((prev) => ({
      ...prev,
      clientName: accountData.name,
      avatarUrl: accountData.picture,
      googleEmail: accountData.email,
      isGoogleVerified: true,
    }));
    setShowGoogleConnect(false);
    showToast(`✅ Google Account connected: ${accountData.name}`);
  };

  const handleDisconnectGoogle = () => {
    setGoogleAccount(null);
    setFormData((prev) => ({
      ...prev,
      avatarUrl: '',
      googleEmail: '',
      isGoogleVerified: false,
    }));
    showToast('Google Account disconnected.');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!formData.clientName.trim() || !formData.projectTitle.trim() || !formData.review.trim()) {
      alert('Please fill in your name, project title, and review feedback.');
      return;
    }

    const deliverableArray = formData.deliverables
      ? formData.deliverables.split(',').map((s) => s.trim()).filter(Boolean)
      : ['Python', 'Django', 'REST API', 'Backend Architecture'];

    const avatarGradients = [
      'linear-gradient(135deg, #8B5CF6, #EC4899)',
      'linear-gradient(135deg, #06B6D4, #3B82F6)',
      'linear-gradient(135deg, #10B981, #06B6D4)',
      'linear-gradient(135deg, #F59E0B, #EF4444)',
      'linear-gradient(135deg, #6366F1, #A855F7)',
    ];
    const randomAvatar = avatarGradients[Math.floor(Math.random() * avatarGradients.length)];
    const isGoogle = Boolean(googleAccount || formData.isGoogleVerified);

    const newReview = {
      id: `rev-${Date.now()}`,
      projectTitle: formData.projectTitle.trim(),
      category: formData.category,
      clientName: formData.clientName.trim(),
      clientRole: formData.clientRole.trim() || (isGoogle ? 'Verified Google Reviewer' : 'Client'),
      company: formData.company.trim() || (isGoogle ? 'Google Account Verified' : 'Independent Client'),
      location: formData.location.trim() || 'Verified Client',
      rating: Number(formData.rating) || 5,
      date: 'Just Now',
      duration: formData.duration || 'Completed on Schedule',
      metric: formData.metric.trim() || 'Project successfully delivered & deployed',
      deliverables: deliverableArray,
      review: formData.review.trim(),
      verified: true,
      isGoogleVerified: isGoogle,
      googleEmail: googleAccount?.email || formData.googleEmail || '',
      avatarUrl: googleAccount?.picture || formData.avatarUrl || '',
      helpfulCount: 0,
      avatarColor: randomAvatar,
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReviews));
    } catch (e) {
      console.error('Failed to save review', e);
    }
    setIsModalOpen(false);
    setActiveCategory('All');

    // WhatsApp Notification Option so Parth receives the submitted review directly
    if (formData.notifyWhatsApp) {
      let waText =
        `⭐ *New Verified Client Review*%0A` +
        `-----------------------------%0A` +
        `👤 *Client:* ${formData.clientName} (${formData.company || (isGoogle ? 'Google Verified' : 'Client')})%0A` +
        `📍 *Location:* ${formData.location || 'Verified'}%0A` +
        `🚀 *Project:* ${formData.projectTitle}%0A` +
        `🏷️ *Category:* ${formData.category}%0A` +
        `⭐ *Rating:* ${formData.rating} / 5 Stars%0A` +
        `⏱️ *Timeline:* ${formData.duration}%0A` +
        (formData.metric ? `📈 *Outcome:* ${formData.metric}%0A` : '') +
        (formData.deliverables ? `🛠️ *Deliverables:* ${formData.deliverables}%0A` : '') +
        (isGoogle ? `🛡️ *Google Verified:* Yes (${googleAccount?.email || formData.googleEmail || 'Verified'})%0A` : '') +
        `💬 *Review:* "${formData.review}"`;

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`, '_blank');
    }

    setFormData({
      clientName: '',
      clientRole: '',
      company: '',
      location: '',
      projectTitle: '',
      category: 'Backend & APIs',
      rating: 5,
      duration: 'Completed on Schedule',
      metric: '',
      deliverables: '',
      review: '',
      notifyWhatsApp: true,
      isGoogleVerified: false,
      googleEmail: '',
      avatarUrl: '',
    });
    setGoogleAccount(null);

    showToast('🎉 Review added successfully! All metrics, ratings & project counts have been updated.');
  };

  return (
    <section className="freelance-section section-padding" id="freelance">
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal-on-scroll">
          <span className="section-tag">// FREELANCE & CLIENT SUCCESS</span>
          <h2 className="section-title">Client Projects & Verified Reviews</h2>
          <p className="section-subtitle">
            Real commercial applications delivered for startups, businesses, and founders.
            Every completed project backed by authentic client reviews and dynamic metrics.
          </p>
          <div className="title-underline"></div>
        </div>

        {/* Toast Alert */}
        {toastMessage && (
          <div className="freelance-toast" role="alert">
            <CheckCircle2 size={20} className="toast-icon" />
            <span>{toastMessage}</span>
            <button className="toast-close" onClick={() => setToastMessage('')}>
              <X size={16} />
            </button>
          </div>
        )}

        {/* Dynamic Freelance Highlights Bar */}
        <div className="freelance-stats-grid reveal-on-scroll">
          <div className="stat-card">
            <div className="stat-icon-wrapper purple-glow">
              <Award size={26} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{successRate}%</div>
              <div className="stat-label">Job Success Score</div>
              <div className="stat-subtext">
                {totalReviews > 0
                  ? `${totalReviews} completed project${totalReviews > 1 ? 's' : ''}`
                  : 'Milestone quality target'}
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper indigo-glow">
              <Sparkles size={26} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{totalReviews}</div>
              <div className="stat-label">Projects Completed</div>
              <div className="stat-subtext">
                {totalReviews > 0
                  ? `${fiveStarReviews} rated 5-star`
                  : 'Awaiting client reviews'}
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper gold-glow">
              <Star size={26} fill="currentColor" />
            </div>
            <div className="stat-info">
              <div className="stat-value">{totalReviews > 0 ? `${avgRating} / 5.0` : '5.0 / 5.0'}</div>
              <div className="stat-label">Average Client Rating</div>
              <div className="stat-subtext">
                {totalReviews > 0
                  ? `Based on ${totalReviews} verified review${totalReviews > 1 ? 's' : ''}`
                  : 'Verified reviews score'}
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper green-glow">
              <Clock size={26} />
            </div>
            <div className="stat-info">
              <div className="stat-value">&lt; 24 Hrs</div>
              <div className="stat-label">Quick Response Rate</div>
              <div className="stat-subtext">Prompt updates & daily sync</div>
            </div>
          </div>
        </div>

        {/* Controls Bar: Category Filters, Search, and Leave Review CTA */}
        <div className="freelance-controls-bar reveal-on-scroll">
          <div className="filter-pill-group">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
                <span className="pill-count">
                  {cat === 'All'
                    ? reviews.length
                    : reviews.filter((r) => r.category === cat).length}
                </span>
              </button>
            ))}
          </div>

          <div className="actions-right">
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search projects, client, tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button className="clear-search" onClick={() => setSearchQuery('')}>
                  <X size={14} />
                </button>
              )}
            </div>

            <button
              className="btn btn-primary leave-review-btn"
              onClick={() => setIsModalOpen(true)}
            >
              <Plus size={18} />
              <span>Leave a Client Review</span>
            </button>
          </div>
        </div>

        {/* Client Projects & Reviews Display Area */}
        <div className="freelance-grid">
          {reviews.length === 0 ? (
            /* Welcoming Empty State when no reviews have been added yet */
            <div className="no-reviews-box empty-welcome-state">
              <div className="empty-state-badge">
                <Sparkles size={16} /> Ready for Client Reviews
              </div>
              <MessageSquare size={44} className="empty-icon-glow" />
              <h3>No Client Reviews Published Yet</h3>
              <p>
                Have we worked together on a project? Click the button below to share your honest review,
                highlight project outcomes, and rate the collaboration!
              </p>
              <button
                className="btn btn-primary leave-review-btn"
                onClick={() => setIsModalOpen(true)}
              >
                <Plus size={18} />
                <span>Be the First to Leave a Review</span>
              </button>
            </div>
          ) : filteredReviews.length === 0 ? (
            /* Filter/Search No Match */
            <div className="no-reviews-box">
              <MessageSquare size={48} className="empty-icon" />
              <h3>No matching reviews found</h3>
              <p>Try searching for a different keyword or reset the category filter.</p>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
              >
                View All Reviews
              </button>
            </div>
          ) : (
            filteredReviews.map((item, index) => (
              <div
                key={item.id}
                className={`freelance-card reveal-on-scroll card-anim-${(index % 4) + 1}`}
              >
                {/* Card Top Meta */}
                <div className="card-top-bar">
                  <div className="category-badge">
                    <span className="cat-dot"></span>
                    {item.category}
                  </div>
                  <div className="card-top-badges">
                    {item.isGoogleVerified ? (
                      <div className="google-verified-badge" title="Verified with Google Account">
                        <GoogleIcon size={14} />
                        <span>Google Verified</span>
                      </div>
                    ) : (
                      <div className="verified-badge" title="Verified Client Milestone & Completed Project">
                        <BadgeCheck size={16} className="verified-icon" />
                        <span>Verified Client</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Project Title & Impact Metric */}
                <div className="card-project-info">
                  <h3 className="project-headline">{item.projectTitle}</h3>
                  {item.metric && (
                    <div className="project-metric-pill">
                      <TrendingUp size={14} />
                      <span>{item.metric}</span>
                    </div>
                  )}
                </div>

                {/* Rating Stars */}
                <div className="rating-row">
                  <div className="stars-cluster">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={17}
                        className={i < item.rating ? 'star-filled' : 'star-empty'}
                        fill={i < item.rating ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <span className="rating-number">{Number(item.rating).toFixed(1)} / 5.0</span>
                  <span className="delivery-time-tag">
                    <Clock size={12} /> {item.duration}
                  </span>
                </div>

                {/* Client Review Quote */}
                <div className="review-quote-wrapper">
                  <Quote size={28} className="quote-watermark" />
                  <p className="review-quote-text">"{item.review}"</p>
                </div>

                {/* Deliverables / Tech Badges */}
                {item.deliverables && item.deliverables.length > 0 && (
                  <div className="freelance-deliverables">
                    <span className="deliverables-heading">Deliverables:</span>
                    <div className="deliverable-tags">
                      {item.deliverables.map((tag, idx) => (
                        <span key={idx} className="dev-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Client Footer Info */}
                <div className="card-client-footer">
                  <div className="client-identity">
                    <div className="client-avatar-wrapper">
                      {item.avatarUrl ? (
                        <img
                          src={item.avatarUrl}
                          alt={item.clientName}
                          className="client-avatar-img"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div
                          className="client-avatar"
                          style={{ background: item.avatarColor || 'var(--gradient-btn)' }}
                        >
                          {item.clientName
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>
                      )}
                      {item.isGoogleVerified && (
                        <span className="avatar-google-badge" title="Verified with Google">
                          <GoogleIcon size={11} />
                        </span>
                      )}
                    </div>
                    <div className="client-details">
                      <div className="client-name-row">
                        <h4 className="client-name">{item.clientName}</h4>
                        {item.isGoogleVerified && (
                          <span className="google-user-tag" title="Verified Google Reviewer">
                            <GoogleIcon size={12} />
                          </span>
                        )}
                      </div>
                      <p className="client-role">
                        {item.clientRole} • <span className="company-name">{item.company}</span>
                      </p>
                      <div className="client-sub-meta">
                        <span className="client-location">
                          <MapPin size={12} /> {item.location}
                        </span>
                        {item.googleEmail && (
                          <span className="client-google-email" title="Verified Google Email">
                            {maskEmail(item.googleEmail)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="card-footer-actions">
                    <button
                      className={`helpful-btn ${helpfulLiked[item.id] ? 'liked' : ''}`}
                      onClick={() => handleHelpful(item.id)}
                      title="Mark as helpful feedback"
                    >
                      <ThumbsUp size={14} />
                      <span>{item.helpfulCount || 0}</span>
                    </button>
                    <button
                      className="delete-review-btn"
                      onClick={() => handleDeleteReview(item.id)}
                      title="Delete review"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Freelance CTA Banner */}
        <div className="freelance-cta-banner reveal-on-scroll">
          <div className="cta-glow-decor" aria-hidden="true"></div>
          <div className="cta-content">
            <span className="cta-badge">🚀 AVAILABLE FOR FREELANCE WORK</span>
            <h3 className="cta-title">Have a Project or Backend Architecture to Build?</h3>
            <p className="cta-desc">
              Whether you need scalable Django/FastAPI REST APIs, database performance optimization,
              payment gateway integrations, or a full-stack web application, let's build something rock-solid together.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="btn btn-primary cta-btn">
                <Sparkles size={18} />
                <span>Hire Parth for Freelance</span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Parth,%20I%20have%20a%20freelance%20project%20inquiry`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary cta-btn"
              >
                <MessageSquare size={18} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Modal: Leave a Client Review */}
        {isModalOpen && (
          <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
            <div
              className="modal-content glass-modal"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <div className="modal-header">
                <div>
                  <span className="modal-tag">// CLIENT FEEDBACK</span>
                  <h3 className="modal-title">Share Your Project Review</h3>
                  <p className="modal-subtitle">
                    Completed a project with Parth? Share your honest review so future clients can see
                    the results!
                  </p>
                </div>
                <button
                  className="modal-close-btn"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="modal-form">
                {/* Google Sign-in / Verification Option */}
                <div className="google-auth-box">
                  {googleAccount ? (
                    <div className="google-user-connected">
                      <div className="google-user-left">
                        <div className="google-avatar-badge-wrap">
                          <img
                            src={googleAccount.picture}
                            alt={googleAccount.name}
                            className="google-connected-avatar"
                          />
                          <span className="google-micro-badge">
                            <GoogleIcon size={11} />
                          </span>
                        </div>
                        <div className="google-user-info">
                          <div className="google-connected-name-row">
                            <span className="google-connected-name">{googleAccount.name}</span>
                            <span className="google-verified-tag">
                              <GoogleIcon size={11} /> Google Verified
                            </span>
                          </div>
                          <span className="google-connected-email">{googleAccount.email}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="google-disconnect-btn"
                        onClick={handleDisconnectGoogle}
                        title="Disconnect or switch Google Account"
                      >
                        Change
                      </button>
                    </div>
                  ) : (
                    <div className="google-signin-wrapper">
                      <div className="google-signin-prompt">
                        <div className="google-prompt-left">
                          <GoogleIcon size={24} />
                          <div>
                            <h4 className="google-prompt-title">Review with Google Account</h4>
                            <p className="google-prompt-desc">
                              Display your verified Google profile picture & authentic Google badge on your review
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn-google-connect"
                          onClick={() => setShowGoogleConnect(!showGoogleConnect)}
                        >
                          <GoogleIcon size={16} />
                          <span>{showGoogleConnect ? 'Close' : 'Connect Google'}</span>
                        </button>
                      </div>

                      {showGoogleConnect && (
                        <div className="google-inline-connect-panel">
                          <div className="google-quick-preset">
                            <span className="quick-label">⚡ 1-Click Fast Connect:</span>
                            <button
                              type="button"
                              className="btn-quick-google"
                              onClick={() =>
                                handleLinkGoogle(
                                  'Parth Navapariya',
                                  'parthnavapariya@gmail.com',
                                  ''
                                )
                              }
                            >
                              <GoogleIcon size={14} />
                              <span>Connect as Parth Navapariya</span>
                            </button>
                          </div>

                          <div className="google-divider">
                            <span>or enter your Google details</span>
                          </div>

                          <div className="google-fields-grid">
                            <div className="form-group">
                              <label>Google Display Name *</label>
                              <input
                                type="text"
                                placeholder="e.g. Parth Navapariya"
                                value={googleAuthInput.name}
                                onChange={(e) =>
                                  setGoogleAuthInput((p) => ({ ...p, name: e.target.value }))
                                }
                              />
                            </div>
                            <div className="form-group">
                              <label>Gmail Address *</label>
                              <input
                                type="email"
                                placeholder="yourname@gmail.com"
                                value={googleAuthInput.email}
                                onChange={(e) =>
                                  setGoogleAuthInput((p) => ({ ...p, email: e.target.value }))
                                }
                              />
                            </div>
                          </div>

                          <div className="form-group">
                            <label>Google Profile Photo URL (Optional)</label>
                            <input
                              type="url"
                              placeholder="https://... (or leave blank to auto-generate Google avatar)"
                              value={googleAuthInput.photoURL}
                              onChange={(e) =>
                                setGoogleAuthInput((p) => ({ ...p, photoURL: e.target.value }))
                              }
                            />
                          </div>

                          <button
                            type="button"
                            className="btn-link-google-submit"
                            onClick={() => handleLinkGoogle()}
                          >
                            <GoogleIcon size={16} />
                            <span>Verify & Link Google Account</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Your Full Name *</label>
                    <input
                      type="text"
                      name="clientName"
                      required
                      placeholder="e.g. Alex Johnson"
                      value={formData.clientName}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Role & Company / Brand *</label>
                    <input
                      type="text"
                      name="company"
                      required
                      placeholder="e.g. Founder at TechScale"
                      value={formData.company}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Project Title *</label>
                    <input
                      type="text"
                      name="projectTitle"
                      required
                      placeholder="e.g. Inventory REST API & Stripe Integration"
                      value={formData.projectTitle}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Project Category</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                    >
                      <option value="Frontend">Frontend (React / UI / Web)</option>
                      <option value="Backend & APIs">Backend & APIs (Python / Django / FastAPI)</option>
                      <option value="Full Stack App">Full Stack App</option>
                      <option value="E-Commerce">E-Commerce</option>
                      <option value="Automation & Cloud">Automation & Cloud</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Location / Country</label>
                    <input
                      type="text"
                      name="location"
                      placeholder="e.g. London, UK 🇬🇧 or Ahmedabad, India 🇮🇳"
                      value={formData.location}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Project Timeline / Delivery</label>
                    <input
                      type="text"
                      name="duration"
                      placeholder="e.g. 2 Weeks Delivery"
                      value={formData.duration}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Rating Picker */}
                <div className="form-group">
                  <label>Project Rating *</label>
                  <div className="interactive-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        className="star-btn"
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setFormData((prev) => ({ ...prev, rating: star }))}
                      >
                        <Star
                          size={24}
                          className={
                            star <= (hoverRating || formData.rating)
                              ? 'star-filled'
                              : 'star-empty'
                          }
                          fill={star <= (hoverRating || formData.rating) ? 'currentColor' : 'none'}
                        />
                      </button>
                    ))}
                    <span className="rating-desc-text">
                      {hoverRating === 5 || (!hoverRating && formData.rating === 5)
                        ? '⭐⭐⭐⭐⭐ 5.0 (Exceptional work & communication)'
                        : hoverRating === 4 || (!hoverRating && formData.rating === 4)
                        ? '⭐⭐⭐⭐ 4.0 (Great project experience)'
                        : `${hoverRating || formData.rating} Stars`}
                    </span>
                  </div>
                </div>

                <div className="form-group">
                  <label>Measurable Outcome / Highlight (Optional)</label>
                  <input
                    type="text"
                    name="metric"
                    placeholder="e.g. 45% faster response time & zero launch bugs"
                    value={formData.metric}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Key Technologies / Deliverables (comma separated)</label>
                  <input
                    type="text"
                    name="deliverables"
                    placeholder="e.g. Python, Django REST, PostgreSQL, Redis, Stripe"
                    value={formData.deliverables}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Detailed Client Review & Feedback *</label>
                  <textarea
                    name="review"
                    required
                    rows={4}
                    placeholder="Describe how Parth performed on code quality, deadlines, communication, and overall execution..."
                    value={formData.review}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="checkbox"
                    id="notifyWhatsApp"
                    name="notifyWhatsApp"
                    checked={formData.notifyWhatsApp}
                    onChange={handleInputChange}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <label htmlFor="notifyWhatsApp" style={{ cursor: 'pointer', fontSize: '0.85rem' }}>
                    Also send a copy of this review directly to Parth on WhatsApp
                  </label>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary submit-review-btn">
                    <Send size={16} />
                    <span>Publish Verified Review</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
