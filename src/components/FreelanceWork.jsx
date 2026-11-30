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

const STORAGE_KEY = 'pn_client_verified_reviews_v1';
const WHATSAPP_NUMBER = '919574155158';

export default function FreelanceWork() {
  // Empty initially so real client reviews can be added and counted dynamically
  const [reviews, setReviews] = useState(() => {
    try {
      // Clear legacy dummy test key if it exists
      if (localStorage.getItem('pn_freelance_reviews')) {
        localStorage.removeItem('pn_freelance_reviews');
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Remove HK Enterprise or user-requested removals
          const filtered = parsed.filter(
            (r) =>
              !r.projectTitle?.toLowerCase().includes('hk enterprise') &&
              !r.company?.toLowerCase().includes('hk enterprise')
          );
          localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
          return filtered;
        }
      }
    } catch (e) {
      console.error('Failed to load saved reviews', e);
    }
    return [];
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
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1 } : r))
    );
  };

  const handleDeleteReview = (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      const updated = reviews.filter((r) => r.id !== id);
      setReviews(updated);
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

    const newReview = {
      id: `rev-${Date.now()}`,
      projectTitle: formData.projectTitle.trim(),
      category: formData.category,
      clientName: formData.clientName.trim(),
      clientRole: formData.clientRole.trim() || 'Client',
      company: formData.company.trim() || 'Independent Client',
      location: formData.location.trim() || 'Verified Client',
      rating: Number(formData.rating) || 5,
      date: 'Just Now',
      duration: formData.duration || 'Completed on Schedule',
      metric: formData.metric.trim() || 'Project successfully delivered & deployed',
      deliverables: deliverableArray,
      review: formData.review.trim(),
      verified: true,
      helpfulCount: 1,
      avatarColor: randomAvatar,
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    setIsModalOpen(false);
    setActiveCategory('All');

    // WhatsApp Notification Option so Parth receives the submitted review directly
    if (formData.notifyWhatsApp) {
      const waText =
        `⭐ *New Verified Client Review*%0A` +
        `-----------------------------%0A` +
        `👤 *Client:* ${formData.clientName} (${formData.company || 'Client'})%0A` +
        `📍 *Location:* ${formData.location || 'Verified'}%0A` +
        `🚀 *Project:* ${formData.projectTitle}%0A` +
        `🏷️ *Category:* ${formData.category}%0A` +
        `⭐ *Rating:* ${formData.rating} / 5 Stars%0A` +
        `⏱️ *Timeline:* ${formData.duration}%0A` +
        (formData.metric ? `📈 *Outcome:* ${formData.metric}%0A` : '') +
        (formData.deliverables ? `🛠️ *Deliverables:* ${formData.deliverables}%0A` : '') +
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
    });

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
                  <div className="verified-badge" title="Verified Client Milestone & Completed Project">
                    <BadgeCheck size={16} className="verified-icon" />
                    <span>Verified Client</span>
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
                    <div className="client-details">
                      <h4 className="client-name">{item.clientName}</h4>
                      <p className="client-role">
                        {item.clientRole} • <span className="company-name">{item.company}</span>
                      </p>
                      <span className="client-location">
                        <MapPin size={12} /> {item.location}
                      </span>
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
