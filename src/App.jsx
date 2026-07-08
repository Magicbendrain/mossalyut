import React, { useState, useMemo, useEffect, useRef } from 'react';
import productsData from './data/products.json';
import './App.css';
import { 
  ShoppingBag, 
  Search, 
  MapPin, 
  Phone, 
  Clock, 
  Play, 
  Plus, 
  Minus, 
  X, 
  Trash2, 
  Star, 
  CheckCircle, 
  Filter, 
  Volume2, 
  Sun, 
  Moon, 
  Sparkles, 
  ArrowRight,
  Send,
  Menu,
  HelpCircle,
  Truck,
  CreditCard,
  ShieldCheck,
  MessageSquare,
  BadgeAlert,
  ThumbsUp,
  FileText,
  Activity
} from 'lucide-react';

// Seeding initial customer reviews
const initialReviews = [
  {
    id: 1,
    author: 'Елена К.',
    date: '28.06.2026',
    rating: 5,
    text: 'Отличная организация!!!! Заказывали там салют на день Рождения дочки, вся работа с клиентами организована на 5+++++!!!!! Индивидуальный подход к покупателю, вне зависимости от суммы заказа!!! Оперативное оформление и организация доставки!!! Спасибо Вам за красоту на нашем празднике! 💥💥💥 Детки визжали от счастья!!! Очень порадовало качество товара, низкие цены и акции! СПАСИИИБОООО!!!🤗🤗🤗'
  },
  {
    id: 2,
    author: 'Владимир Е.',
    date: '15.06.2026',
    rating: 5,
    text: 'Долго выбирал где именно взять салют и сейчас с уверенностью могу сказать, что не ошибся с выбором. Взял 100 залповый салют. Артем очень доходчиво рассказал все особенности и нюансы. Следующий салют обязательно в этом же месте возьму. Спасибо.'
  },
  {
    id: 3,
    author: 'Николай П.',
    date: '02.06.2026',
    rating: 5,
    text: 'Третий год покупаю там фейерверки. Качественные, недорогие, яркие. Продавец — профи. Говоришь, что надо — он находит, и все в точку, дети в восторге. Все салюты, приобретенные там, оправдали ожидания. Рекомендую. Кстати, на многие фейерверки можно посмотреть видео. Это классно! 👍'
  },
  {
    id: 4,
    author: 'Евгения С.',
    date: '20.05.2026',
    rating: 5,
    text: 'Приобретали в этом магазине большие хлопушки. Продавец профессионал своего дела, объяснил, в какой хлопушке какие конфетти, что и как. В разговоре узнав, что хлопушки приобретаем для сына на день рождения, подарил две большие хлопушки, было неожиданно и очень приятно. Настоятельно рекомендую.'
  },
  {
    id: 5,
    author: 'Ольга',
    date: '08.05.2026',
    rating: 5,
    text: 'Классный магазин фейерверков. Большой выбор товаров, была приятно удивлена, когда заглянула. Цены адекватные, как на маркетплейсах, но не надо ждать заказ неделю, и посоветуют на любой кошелек. Легко найти магазин в ТЦ, есть навигация. Уйдете довольные, рекомендую!'
  },
  {
    id: 6,
    author: 'Алексей',
    date: '22.04.2026',
    rating: 5,
    text: 'Отличный магазин и персонал. Живем в другом городе и неоднократно пользуемся. Получаем консультации по телефону и в мессенджере. Отправка оперативная. Рекомендуем тем, кто не знает что и как выбрать, особенно кто проживает в других регионах! Дети и взрослые ждут с нетерпением.'
  }
];

export default function App() {
  // Page state: 'home' | 'catalog' | 'events'
  const [currentPage, setCurrentPage] = useState('home');

  // Navigation & Category states inside Catalog view
  // Active main tab: 'day' | 'night'
  const [activeTab, setActiveTab] = useState('day');
  const [activeSubcat, setActiveSubcat] = useState('all');
  
  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [selectedCalibers, setSelectedCalibers] = useState([]);
  const [selectedShots, setSelectedShots] = useState([]); // Array of shot range keys
  const [sortBy, setSortBy] = useState('default');

  // Shopping Cart state
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [checkoutAddress, setCheckoutAddress] = useState('ул. Маршала Федоренко, д. 12 (Самовывоз)');
  const [checkoutNotes, setCheckoutNotes] = useState('');
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);
  const [orderCode, setOrderCode] = useState('');

  // Event request form state (Events block)
  const [eventTypeName, setEventTypeName] = useState('');
  const [eventPhone, setEventPhone] = useState('');
  const [eventType, setEventType] = useState('Гендер-пати');
  const [eventDate, setEventDate] = useState('');
  const [eventDetails, setEventDetails] = useState('');
  const [isEventSuccess, setIsEventSuccess] = useState(false);

  // Quick Landing callback state
  const [quickConsultName, setQuickConsultName] = useState('');
  const [quickConsultPhone, setQuickConsultPhone] = useState('');
  const [isQuickConsultSuccess, setIsQuickConsultSuccess] = useState(false);

  // Reviews state
  const [reviews, setReviews] = useState(initialReviews);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState('');

  // Video preview Modal state
  const [activeVideo, setActiveVideo] = useState(null); // { name, url, parsed }
  const [playingVideoId, setPlayingVideoId] = useState(null);

  // Showroom Playlist Video state
  const playlist = [
    {
      id: 1,
      name: "Батарея салютов «Золотая парча» (100 залпов)",
      desc: "Шоу крупных золотых фейерверков с трещащими кометами и мерцающим веером.",
      embedUrl: "https://www.youtube.com/embed/S-t14kM3nss"
    },
    {
      id: 2,
      name: "Ночной запуск: Салют «Красный Дракон» (150 залпов)",
      desc: "Мощный стозалповый фейерверк крупного калибра с яркими хвостами дракона.",
      embedUrl: "https://www.youtube.com/embed/k31iI7t9lS0"
    },
    {
      id: 3,
      name: "Холодные сценические фонтаны (Презентация шоу)",
      desc: "Синхронный запуск холодных фонтанов высотой 3 метра для свадебного танца.",
      embedUrl: "https://www.youtube.com/embed/F0f8h9U7R4s"
    }
  ];
  const [showroomVideo, setShowroomVideo] = useState(playlist[0]);

  // Footer tab state: 'delivery' | 'payment' | 'guarantees'
  const [footerInfoTab, setFooterInfoTab] = useState('delivery');

  // Theme state
  const [theme, setTheme] = useState('dark');

  // Mobile navigation drawer state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Ref for drawer accessibility focus
  const cartDrawerRef = useRef(null);

  // Toggle Theme
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  // Helper: parse video URLs for modal player
  const parseVideoUrl = (url) => {
    if (!url) return null;
    
    // YouTube embeds
    if (url.includes('youtube.com') || url.includes('youtu.be') || url.includes('youtube.com/shorts')) {
      let videoId = '';
      if (url.includes('shorts/')) {
        const parts = url.split('shorts/');
        if (parts[1]) videoId = parts[1].split('?')[0];
      } else if (url.includes('v=')) {
        videoId = url.split('v=')[1].split('&')[0];
      } else if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1].split('?')[0];
      }
      if (videoId) {
        return { type: 'embed', provider: 'YouTube', embedUrl: `https://www.youtube.com/embed/${videoId}` };
      }
    }
    
    // RuTube embeds
    if (url.includes('rutube.ru')) {
      const match = url.match(/video\/([a-zA-Z0-9]+)/);
      if (match && match[1]) {
        return { type: 'embed', provider: 'RuTube', embedUrl: `https://rutube.ru/play/embed/${match[1]}/` };
      }
    }

    // Yandex Video embeds
    if (url.includes('yandex.ru/video/preview') || url.includes('yandex.ru/video/embed') || url.includes('yandex.ru/video')) {
      const match = url.match(/preview\/(\d+)/) || url.match(/embed\/(\d+)/) || url.match(/video\/(\d+)/);
      if (match && match[1]) {
        return { type: 'embed', provider: 'Yandex', embedUrl: `https://yandex.ru/video/iframe/preview/${match[1]}` };
      }
      const filmIdMatch = url.match(/filmId=(\d+)/);
      if (filmIdMatch && filmIdMatch[1]) {
        return { type: 'embed', provider: 'Yandex', embedUrl: `https://yandex.ru/video/iframe/preview/${filmIdMatch[1]}` };
      }
    }

    // VK Video embeds
    if (url.includes('vkvideo.ru') || url.includes('vk.com')) {
      const match = url.match(/video(-?\d+)_(\d+)/);
      if (match && match[1] && match[2]) {
        return { type: 'embed', provider: 'VK', embedUrl: `https://vk.com/video_ext.php?oid=${match[1]}&id=${match[2]}` };
      }
    }
    
    return { type: 'link', provider: 'Видео', linkUrl: url };
  };

  // Product categories list based on active main tab
  const subcategories = useMemo(() => {
    if (activeTab === 'day') {
      return [
        { key: 'all', name: 'Все дневные' },
        { key: 'streamers', name: 'Салюты с лентами (Лапша)' },
        { key: 'ground_smoke', name: 'Наземные дымы' },
        { key: 'hand_smoke', name: 'Ручные дымы' }
      ];
    } else {
      return [
        { key: 'all', name: 'Все ночные' },
        { key: 'batteries', name: 'Батареи салютов' },
        { key: 'fans', name: 'Веерные салюты' },
        { key: 'straight', name: 'Прямые салюты' },
        { key: 'fox_tails', name: 'Салюты Лисий хвост' },
        { key: 'sparklers', name: 'Бенгальские огни' },
        { key: 'night_fans', name: 'Ночные веерные' },
        { key: 'effect_fireworks', name: 'С эффектами' }
      ];
    }
  }, [activeTab]);

  // Reset subcategory when catalog tab changes
  useEffect(() => {
    setActiveSubcat('all');
  }, [activeTab]);

  // Get list of unique calibers available for the current active catalog tab
  const calibersList = useMemo(() => {
    const currentCatProducts = productsData.filter(p => p.category === activeTab);
    const uniqueCalibers = [...new Set(currentCatProducts.map(p => p.caliber).filter(Boolean))];
    return uniqueCalibers.sort();
  }, [activeTab]);

  // Filtered and Sorted Products List
  const filteredProducts = useMemo(() => {
    // 1. Filter by category
    let result = productsData.filter(p => p.category === activeTab);
    
    // 2. Filter by subcategory
    if (activeSubcat !== 'all') {
      result = result.filter(p => p.subcategory === activeSubcat);
    }
    
    // 3. Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.article.toLowerCase().includes(q) ||
        (p.subcategory_name && p.subcategory_name.toLowerCase().includes(q))
      );
    }
    
    // 4. Price Min
    if (priceMin !== '') {
      const min = parseFloat(priceMin);
      if (!isNaN(min)) {
        result = result.filter(p => p.price >= min);
      }
    }
    
    // 5. Price Max
    if (priceMax !== '') {
      const max = parseFloat(priceMax);
      if (!isNaN(max)) {
        result = result.filter(p => p.price <= max);
      }
    }
    
    // 6. Caliber
    if (selectedCalibers.length > 0) {
      result = result.filter(p => selectedCalibers.includes(p.caliber));
    }
    
    // 7. Shot range filter
    if (selectedShots.length > 0) {
      result = result.filter(p => {
        if (!p.shots) return false;
        return selectedShots.some(range => {
          if (range === 'small') return p.shots <= 25;
          if (range === 'medium') return p.shots > 25 && p.shots <= 50;
          if (range === 'large') return p.shots > 50 && p.shots <= 100;
          if (range === 'extra') return p.shots > 100;
          return false;
        });
      });
    }

    // 8. Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'shots-desc') {
      result.sort((a, b) => (b.shots || 0) - (a.shots || 0));
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    return result;
  }, [activeTab, activeSubcat, searchQuery, priceMin, priceMax, selectedCalibers, selectedShots, sortBy]);

  // Cart operations
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? { ...item, quantity: nextQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  const totalItemsCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  // Handle Checkout Order submission
  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!checkoutName || !checkoutPhone) {
      alert('Пожалуйста, заполните Имя и Телефон!');
      return;
    }
    const code = 'MS-' + Math.floor(100000 + Math.random() * 900000);
    setOrderCode(code);
    setIsCheckoutSuccess(true);
    setCart([]);
  };

  // Handle Event request form submission
  const handleEventSubmit = (e) => {
    e.preventDefault();
    if (!eventTypeName || !eventPhone) {
      alert('Пожалуйста, заполните Имя и Телефон!');
      return;
    }
    setIsEventSuccess(true);
  };

  // Handle Quick landing consultation submission
  const handleQuickConsultSubmit = (e) => {
    e.preventDefault();
    if (!quickConsultName || !quickConsultPhone) {
      alert('Пожалуйста, укажите имя и телефон!');
      return;
    }
    setIsQuickConsultSuccess(true);
    setQuickConsultName('');
    setQuickConsultPhone('');
  };

  // Handle New review submission
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewText.trim()) {
      alert('Пожалуйста, укажите имя и напишите отзыв!');
      return;
    }
    const dateObj = new Date();
    const formattedDate = `${String(dateObj.getDate()).padStart(2, '0')}.${String(dateObj.getMonth() + 1).padStart(2, '0')}.${dateObj.getFullYear()}`;
    const newRev = {
      id: Date.now(),
      author: newReviewAuthor,
      date: formattedDate,
      rating: newReviewRating,
      text: newReviewText
    };
    setReviews(prev => [newRev, ...prev]);
    setNewReviewAuthor('');
    setNewReviewText('');
    setNewReviewRating(5);
  };

  // Reset all filters
  const resetFilters = () => {
    setPriceMin('');
    setPriceMax('');
    setSelectedCalibers([]);
    setSelectedShots([]);
    setSortBy('default');
    setSearchQuery('');
  };

  // Toggle Caliber selections
  const handleCaliberToggle = (cal) => {
    setSelectedCalibers(prev => 
      prev.includes(cal) ? prev.filter(c => c !== cal) : [...prev, cal]
    );
  };

  // Toggle Shots selections
  const handleShotRangeToggle = (range) => {
    setSelectedShots(prev => 
      prev.includes(range) ? prev.filter(r => r !== range) : [...prev, range]
    );
  };

  // Drawer accessibility trap focus when open
  useEffect(() => {
    if (isCartOpen && cartDrawerRef.current) {
      // Set focus to drawer header or close button
      const closeBtn = cartDrawerRef.current.querySelector('.btn-close');
      if (closeBtn) closeBtn.focus();
    }
  }, [isCartOpen]);

  // Prevent scrolling behind modal or drawer
  useEffect(() => {
    if (isCartOpen || activeVideo || isCheckoutSuccess || isQuickConsultSuccess || isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isCartOpen, activeVideo, isCheckoutSuccess, isQuickConsultSuccess, isMobileMenuOpen]);

  // Navigate from the mobile drawer and close it
  const handleMobileNav = (page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate to catalog with specific tab
  const navigateToCatalog = (tabKey) => {
    setActiveTab(tabKey);
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container" id="top">
      <a href="#main-content" className="skip-link">Перейти к контенту</a>

      {/* SITE HEADER */}
      <header className="site-header">
        <div className="header-container">
          <a href="#" className="brand" aria-label="Моссалют Главная" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>
            <div className="logo-icon-container">
              <Sparkles className="logo-icon" aria-hidden="true" />
            </div>
            <div className="logo-text">
              МОССАЛЮТ
              <span className="logo-sub">Салюты & Фейерверки</span>
            </div>
          </a>

          {/* Navigation Links (SPA switching) */}
          <nav className="nav-links" aria-label="Основное меню">
            <button 
              className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentPage('home')}
            >
              Главная
            </button>
            <button 
              className={`nav-link ${currentPage === 'catalog' ? 'active' : ''}`}
              onClick={() => setCurrentPage('catalog')}
            >
              Каталог товаров
            </button>
            <button 
              className={`nav-link ${currentPage === 'events' ? 'active' : ''}`}
              onClick={() => setCurrentPage('events')}
            >
              Организация шоу
            </button>
            <a 
              href="#reviews" 
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                // Ensure we are on home page where reviews are located, then scroll
                setCurrentPage('home');
                setTimeout(() => {
                  document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            >
              Отзывы
            </a>
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            {currentPage === 'catalog' && (
              <div className="search-container">
                <label htmlFor="header-search" className="sr-only">Поиск по каталогу</label>
                <Search className="search-icon" aria-hidden="true" />
                <input 
                  id="header-search"
                  type="text" 
                  className="search-input" 
                  placeholder="Поиск..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}

            <button 
              className="icon-btn theme-toggle-btn"
              onClick={toggleTheme} 
              aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить темную тему'}
              title={theme === 'dark' ? 'Включить светлую тему' : 'Включить темную тему'}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button 
              className="icon-btn cart-btn" 
              onClick={() => setIsCartOpen(true)}
              aria-label={`Корзина, открывает боковую панель. Выбрано товаров: ${totalItemsCount}`}
              title="Открыть корзину"
            >
              <ShoppingBag size={20} />
              {totalItemsCount > 0 && <span className="cart-badge">{totalItemsCount}</span>}
            </button>

            <button 
              className="icon-btn mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Открыть меню навигации"
              title="Меню"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE NAVIGATION DRAWER */}
      {isMobileMenuOpen && (
        <>
          <div className="mobile-nav-overlay" onClick={() => setIsMobileMenuOpen(false)} />
          <nav className="mobile-nav-drawer" aria-label="Мобильное меню" role="dialog" aria-modal="true">
            <div className="mobile-nav-header">
              <div className="logo-text" style={{ fontSize: '1.3rem' }}>
                МОССАЛЮТ
                <span className="logo-sub">Салюты & Фейерверки</span>
              </div>
              <button className="btn-close" onClick={() => setIsMobileMenuOpen(false)} aria-label="Закрыть меню">
                <X size={24} />
              </button>
            </div>
            <div className="mobile-nav-links">
              <button 
                className={`mobile-nav-link ${currentPage === 'home' ? 'active' : ''}`}
                onClick={() => handleMobileNav('home')}
              >
                <Sparkles size={18} />
                Главная
              </button>
              <button 
                className={`mobile-nav-link ${currentPage === 'catalog' ? 'active' : ''}`}
                onClick={() => handleMobileNav('catalog')}
              >
                <ShoppingBag size={18} />
                Каталог товаров
              </button>
              <button 
                className={`mobile-nav-link ${currentPage === 'events' ? 'active' : ''}`}
                onClick={() => handleMobileNav('events')}
              >
                <Play size={18} />
                Организация шоу
              </button>
              <button 
                className="mobile-nav-link"
                onClick={() => {
                  setCurrentPage('home');
                  setIsMobileMenuOpen(false);
                  setTimeout(() => {
                    document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
              >
                <Star size={18} />
                Отзывы
              </button>
            </div>
            <div className="mobile-nav-footer">
              <a href="tel:+79855455800" className="mobile-nav-contact">
                <Phone size={16} />
                +7 (985) 545-58-00
              </a>
              <div className="mobile-nav-contact">
                <Clock size={16} />
                09:00 – 22:00 ежедневно
              </div>
            </div>
          </nav>
        </>
      )}

      {/* SPA PAGE CONTENT SELECTOR */}
      <div id="main-content">
        
        {/* ==========================================================================
           PAGE 1: LANDING / HOME PAGE
           ========================================================================== */}
        {currentPage === 'home' && (
          <>
            {/* HERO BANNER SECTION */}
            <section className="hero-section" aria-label="Приветственный баннер">
              <div className="hero-sparks" aria-hidden="true">
                <span className="hero-spark s1" />
                <span className="hero-spark s2" />
                <span className="hero-spark s3" />
                <span className="hero-spark s4" />
                <span className="hero-spark s5" />
                <span className="hero-spark s6" />
              </div>
              <div className="hero-content">
                <span className="hero-badge">
                  <Sparkles size={14} aria-hidden="true" />
                  Сертифицированная пиротехника в Москве
                </span>
                <h1 className="hero-title">Искусство огненных шоу и фейерверков</h1>
                <p className="hero-subtitle">
                  Экспресс-доставка, профессиональный запуск и организация праздников под ключ. Посетите наш шоурум на улице Маршала Федоренко, 12.
                </p>
                <div className="hero-ctas">
                  <button className="btn-primary" onClick={() => setCurrentPage('catalog')}>
                    Перейти в каталог салютов
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                  <button className="btn-secondary" onClick={() => setCurrentPage('events')}>
                    Услуги пиротехников
                  </button>
                </div>
                <div className="hero-stats" role="list">
                  <div className="hero-stat" role="listitem">
                    <span className="hero-stat-value">500+</span>
                    <span className="hero-stat-label">салютов в каталоге</span>
                  </div>
                  <div className="hero-stat" role="listitem">
                    <span className="hero-stat-value">2 часа</span>
                    <span className="hero-stat-label">экспресс-доставка</span>
                  </div>
                  <div className="hero-stat" role="listitem">
                    <span className="hero-stat-value">4.9</span>
                    <span className="hero-stat-label">рейтинг на Яндексе</span>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 2: CONVENIENCES & ADVANTAGES */}
            <section className="landing-section" aria-labelledby="adv-title">
              <h2 id="adv-title" className="landing-section-title">Всё для вашего удобства</h2>
              <p className="landing-section-subtitle">Мы создали лучший сервис по продаже и организации фейерверков в Москве</p>
              
              <div className="conveniences-grid">
                
                <div className="convenience-card">
                  <div className="convenience-icon-wrapper">
                    <Truck size={24} aria-hidden="true" />
                  </div>
                  <h3 className="convenience-title">Экспресс-доставка</h3>
                  <p className="convenience-desc">
                    Бесплатная доставка за 2 часа по Ховрино и Бусиново при заказе от 3000 рублей. Быстрая доставка в любую точку Москвы.
                  </p>
                </div>

                <div className="convenience-card cyan">
                  <div className="convenience-icon-wrapper">
                    <ShieldCheck size={24} aria-hidden="true" />
                  </div>
                  <h3 className="convenience-title">100% Безопасность</h3>
                  <p className="convenience-desc">
                    Вся продукция имеет российские сертификаты соответствия EAC. Мы проверяем целостность коробок и сроки годности перед каждой отправкой.
                  </p>
                </div>

                <div className="convenience-card gold">
                  <div className="convenience-icon-wrapper">
                    <Play size={24} aria-hidden="true" />
                  </div>
                  <h3 className="convenience-title">Видео каждого салюта</h3>
                  <p className="convenience-desc">
                    Не покупайте кота в мешке! На карточке каждого товара есть видеозапись реального запуска фейерверка, чтобы вы знали, какой эффект получите.
                  </p>
                </div>

                <div className="convenience-card cyan">
                  <div className="convenience-icon-wrapper">
                    <MessageSquare size={24} aria-hidden="true" />
                  </div>
                  <h3 className="convenience-title">Консультация эксперта</h3>
                  <p className="convenience-desc">
                    Наш дежурный пиротехник поможет рассчитать необходимое число залпов и калибр под вашу площадку и бюджет.
                  </p>
                </div>

                <div className="convenience-card gold">
                  <div className="convenience-icon-wrapper">
                    <CreditCard size={24} aria-hidden="true" />
                  </div>
                  <h3 className="convenience-title">Скидка 2% при оплате СБП</h3>
                  <p className="convenience-desc">
                    Принимаем любые карты, наличные, безналичный расчет для организаций. При оплате по QR-коду СБП дарим моментальную скидку 2% на весь заказ.
                  </p>
                </div>

                <div className="convenience-card">
                  <div className="convenience-icon-wrapper">
                    <Activity size={24} aria-hidden="true" />
                  </div>
                  <h3 className="convenience-title">Аренда радиопультов</h3>
                  <p className="convenience-desc">
                    Сдаем в аренду и продаем профессиональные многоканальные пульты дистанционного запуска для безопасного и синхронного поджигания салютов.
                  </p>
                </div>

              </div>
            </section>

            {/* SECTION 3: CATEGORY TEASERS */}
            <section className="landing-section" style={{ backgroundColor: 'hsla(var(--bg-surface), 0.2)' }} aria-labelledby="cat-title">
              <h2 id="cat-title" className="landing-section-title">Разделы пиротехники</h2>
              <p className="landing-section-subtitle">Выберите интересующее вас направление для детального изучения</p>

              <div className="teasers-grid">
                
                <div className="teaser-card day">
                  <div>
                    <span className="teaser-badge">Дневные эффекты</span>
                    <h3 className="teaser-title">Дневные салюты</h3>
                    <p className="teaser-desc">
                      Салюты с разноцветными лентами-лапшой, густые дымовые мины, ручные факелы и шашки для Gender Party и красочных дневных фотосессий.
                    </p>
                  </div>
                  <button className="teaser-btn" onClick={() => navigateToCatalog('day')}>
                    Смотреть дневные салюты
                    <ArrowRight size={16} />
                  </button>
                </div>

                <div className="teaser-card night">
                  <div>
                    <span className="teaser-badge">Ночная магия</span>
                    <h3 className="teaser-title">Ночные фейерверки</h3>
                    <p className="teaser-desc">
                      Классические батареи салютов от 7 до 132 залпов, веерные залпы, снопы искр «Лисий хвост», бенгальские огни и мерцающие кометы.
                    </p>
                  </div>
                  <button className="teaser-btn" onClick={() => navigateToCatalog('night')}>
                    Открыть ночной каталог
                    <ArrowRight size={16} />
                  </button>
                </div>

                <div className="teaser-card events">
                  <div>
                    <span className="teaser-badge">Шоу под ключ</span>
                    <h3 className="teaser-title">Проведение шоу</h3>
                    <p className="teaser-desc">
                      Холодные фонтаны для танца молодых, тяжелый дым на пол, горящие пиротехнические сердца, вертушки и организация шоу-программ пиротехниками.
                    </p>
                  </div>
                  <button className="teaser-btn" onClick={() => setCurrentPage('events')}>
                    Услуги и цены
                    <ArrowRight size={16} />
                  </button>
                </div>

              </div>
            </section>

            {/* SECTION 4: HOW IT WORKS & SAFETY RULES */}
            <section className="landing-section" aria-labelledby="steps-title">
              <h2 id="steps-title" className="landing-section-title">Правила безопасного запуска</h2>
              <p className="landing-section-subtitle">Простые шаги для идеального и безопасного праздника</p>
              
              <div className="steps-grid">
                <div className="step-card">
                  <span className="step-number">01</span>
                  <h3 className="step-title">Выбор площадки</h3>
                  <p className="step-desc">
                    Выберите ровную открытую площадку вдали от жилых домов (минимум 30-50 метров), деревьев и линий электропередач.
                  </p>
                </div>

                <div className="step-card">
                  <span className="step-number">02</span>
                  <h3 className="step-title">Надежная фиксация</h3>
                  <p className="step-desc">
                    Установите коробку фейерверка на твердую поверхность. Обложите кирпичами, камнями или присыпьте плотным снегом во избежание опрокидывания.
                  </p>
                </div>

                <div className="step-card">
                  <span className="step-number">03</span>
                  <h3 className="step-title">Поджигание фитиля</h3>
                  <p className="step-desc">
                    Освободите фитиль, поджигайте на расстоянии вытянутой руки. Никогда не наклоняйтесь над коробкой салюта во время поджигания!
                  </p>
                </div>

                <div className="step-card">
                  <span className="step-number">04</span>
                  <h3 className="step-title">Безопасная зона</h3>
                  <p className="step-desc">
                    Сразу после поджигания быстро отойдите спиной вперед на безопасное расстояние (не менее 20-25 метров) к зрителям.
                  </p>
                </div>
              </div>
            </section>

            {/* SECTION 4.5: VIDEO SHOWROOM SHOWCASE */}
            <section className="landing-section" aria-labelledby="showroom-title">
              <h2 id="showroom-title" className="landing-section-title">Видео-презентации наших салютов</h2>
              <p className="landing-section-subtitle">Смотрите живые записи запусков наших лучших фейерверков и пиротехнических шоу</p>
              
              <div className="showroom-grid">
                {/* Left side: Main Player */}
                <div className="showroom-player-panel">
                  <div className="showroom-video-wrapper">
                    <iframe 
                      className="showroom-video-iframe"
                      src={showroomVideo.embedUrl}
                      title={showroomVideo.name}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="showroom-video-info">
                    <h3 className="showroom-video-title">{showroomVideo.name}</h3>
                    <p className="showroom-video-desc">{showroomVideo.desc}</p>
                  </div>
                </div>

                {/* Right side: Playlist Selection */}
                <div className="showroom-playlist-panel">
                  <h3 className="showroom-playlist-title">Другие видео:</h3>
                  {playlist.map(item => (
                    <div 
                      key={item.id}
                      className={`playlist-item-card ${showroomVideo.id === item.id ? 'active' : ''}`}
                      onClick={() => setShowroomVideo(item)}
                      role="button"
                      tabIndex="0"
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setShowroomVideo(item); }}
                      aria-label={`Воспроизвести видео: ${item.name}`}
                    >
                      <div className="playlist-item-thumbnail">
                        <Play size={16} />
                      </div>
                      <div className="playlist-item-details">
                        <h4 className="playlist-item-name">{item.name}</h4>
                        <span className="playlist-item-duration">Демо-видео</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 5: OFFICE & LOCATION CALLOUT */}
            <section className="landing-section" style={{ backgroundColor: 'hsla(var(--bg-surface), 0.2)' }} aria-label="Контакты и карта">
              <div className="callout-info-banner">
                <div className="callout-text">
                  <h3>Шоурум и пункт выдачи в Москве</h3>
                  <p>
                    Вы можете лично приехать в наш магазин, получить детальную консультацию специалиста и забрать свой заказ самовывозом со скидкой. Перед визитом, пожалуйста, оформите заказ или предупредите менеджера по телефону.
                  </p>
                  
                  <div className="callout-details">
                    <div className="callout-detail-item">
                      <MapPin className="callout-icon" size={20} />
                      <strong>Адрес:</strong> Москва, ул. Маршала Федоренко, д. 12 (метро Ховрино, ТЦ «Бусиново», 2-й этаж)
                    </div>
                    <div className="callout-detail-item">
                      <Phone className="callout-icon" size={20} />
                      <strong>Телефон:</strong> +7 (985) 545-58-00 (заказы), +7 (995) 896-66-56 (магазин)
                    </div>
                    <div className="callout-detail-item">
                      <Clock className="callout-icon" size={20} />
                      <strong>Время работы:</strong> с 09:00 до 22:00 без выходных
                    </div>
                  </div>
                </div>

                <div className="callout-map-container">
                  <iframe 
                    src="https://yandex.ru/map-widget/v1/?ll=37.488872%2C55.881864&z=16&mode=search&text=%D0%9C%D0%BE%D1%81%D1%81%D0%B0%D0%BB%D1%8E%D1%82%20%D0%9C%D0%B0%D1%80%D1%88%D0%B0%D0%BB%D0%B0%20%D0%A4%D0%B5%D0%B4%D0%BE%D1%80%D0%B5%D0%BD%D0%BA%D0%BE%2012" 
                    className="callout-map-iframe"
                    allowFullScreen={true}
                    title="Карта проезда к магазину Моссалют"
                  ></iframe>
                </div>
              </div>
            </section>

            {/* SECTION 6: QUICK CONSULTATION FORM */}
            <section className="landing-section" aria-labelledby="consult-title">
              <div className="quick-consult-form">
                <h3 id="consult-title" className="quick-consult-title">Нужна помощь в выборе пиротехники?</h3>
                <p className="quick-consult-desc">
                  Оставьте ваше имя и номер телефона. Наш специалист перезвонит вам в течение 5 минут и подберет лучший фейерверк для вашего праздника!
                </p>

                {isQuickConsultSuccess ? (
                  <div className="quick-consult-success">
                    <CheckCircle style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
                    <strong>Спасибо! Заявка успешно принята. Мы свяжемся с вами в ближайшее время.</strong>
                  </div>
                ) : (
                  <>
                    <div className="form-group" style={{ width: '100%' }}>
                      <label htmlFor="q-name" className="spec-label">Ваше Имя</label>
                      <input 
                        id="q-name"
                        type="text" 
                        className="form-input" 
                        placeholder="Алексей" 
                        value={quickConsultName}
                        onChange={(e) => setQuickConsultName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ width: '100%' }}>
                      <label htmlFor="q-phone" className="spec-label">Телефон</label>
                      <input 
                        id="q-phone"
                        type="tel" 
                        className="form-input" 
                        placeholder="+7 (999) 999-99-99" 
                        value={quickConsultPhone}
                        onChange={(e) => setQuickConsultPhone(e.target.value)}
                        required
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="btn-primary quick-consult-submit" 
                      onClick={handleQuickConsultSubmit}
                    >
                      <Send size={16} aria-hidden="true" />
                      Заказать звонок
                    </button>
                  </>
                )}
              </div>
            </section>
          </>
        )}

        {/* ==========================================================================
           PAGE 2: PRODUCT CATALOG VIEW
           ========================================================================== */}
        {currentPage === 'catalog' && (
          <div className="catalog-layout">
            
            {/* SIDEBAR FILTERS */}
            <aside className="filters-sidebar" aria-label="Параметры фильтрации">
              <h2 className="sidebar-title">
                <Filter size={18} aria-hidden="true" />
                Фильтры
              </h2>
              
              {/* Filter by Price */}
              <div className="filter-group">
                <span className="filter-label">Цена, руб</span>
                <div className="price-inputs">
                  <input 
                    type="number" 
                    className="price-input" 
                    placeholder="от" 
                    value={priceMin}
                    onChange={(e) => setPriceMin(e.target.value)}
                    aria-label="Минимальная цена"
                  />
                  <span className="price-divider">—</span>
                  <input 
                    type="number" 
                    className="price-input" 
                    placeholder="до" 
                    value={priceMax}
                    onChange={(e) => setPriceMax(e.target.value)}
                    aria-label="Максимальная цена"
                  />
                </div>
              </div>

              {/* Filter by Caliber */}
              {calibersList.length > 0 && (
                <div className="filter-group">
                  <span className="filter-label">Калибр, дюймы</span>
                  <div className="checkbox-group">
                    {calibersList.map(cal => (
                      <label key={cal} className="checkbox-label">
                        <input 
                          type="checkbox" 
                          className="checkbox-input"
                          checked={selectedCalibers.includes(cal)}
                          onChange={() => handleCaliberToggle(cal)}
                        />
                        {cal}" калибр
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Filter by Shots Count */}
              <div className="filter-group">
                <span className="filter-label">Количество залпов</span>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      className="checkbox-input"
                      checked={selectedShots.includes('small')}
                      onChange={() => handleShotRangeToggle('small')}
                    />
                    До 25 залпов
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      className="checkbox-input"
                      checked={selectedShots.includes('medium')}
                      onChange={() => handleShotRangeToggle('medium')}
                    />
                    26 - 50 залпов
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      className="checkbox-input"
                      checked={selectedShots.includes('large')}
                      onChange={() => handleShotRangeToggle('large')}
                    />
                    51 - 100 залпов
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      className="checkbox-input"
                      checked={selectedShots.includes('extra')}
                      onChange={() => handleShotRangeToggle('extra')}
                    />
                    Более 100 залпов
                  </label>
                </div>
              </div>

              {/* Reset Filters */}
              <button className="reset-filters-btn" onClick={resetFilters}>
                Сбросить все фильтры
              </button>
            </aside>

            {/* CATALOG CONTENT */}
            <section className="catalog-content" aria-label="Список товаров">
              
              {/* Internal Tab Bar (Day / Night switch inside Catalog Page) */}
              <div className="main-tabs" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <button 
                  className={`main-tab day-tab ${activeTab === 'day' ? 'active' : ''}`}
                  onClick={() => setActiveTab('day')}
                  aria-selected={activeTab === 'day'}
                  role="tab"
                >
                  <Sparkles className="tab-icon" aria-hidden="true" />
                  Дневные салюты
                </button>
                <button 
                  className={`main-tab night-tab ${activeTab === 'night' ? 'active' : ''}`}
                  onClick={() => setActiveTab('night')}
                  aria-selected={activeTab === 'night'}
                  role="tab"
                >
                  <Moon className="tab-icon" aria-hidden="true" />
                  Ночные салюты
                </button>
              </div>

              {/* Subcategories Horizontal Scroll Filter */}
              <div className="subcategory-filters" aria-label="Подкатегории" style={{ borderBottom: 'none', marginBottom: '1rem' }}>
                {subcategories.map(sub => (
                  <button 
                    key={sub.key} 
                    className={`sub-btn ${activeSubcat === sub.key ? 'active' : ''}`}
                    onClick={() => setActiveSubcat(sub.key)}
                  >
                    {sub.name}
                  </button>
                ))}
              </div>

              {/* Product header with sorting controls */}
              <div className="catalog-header" style={{ borderTop: '1px solid hsla(var(--border-color), 0.5)', paddingTop: '1rem', marginBottom: '1rem' }}>
                <div className="results-count">
                  Найдено товаров: <strong>{filteredProducts.length}</strong>
                </div>
                
                <div className="sort-select-wrapper">
                  <label htmlFor="catalog-sort" className="results-count">Сортировка:</label>
                  <select 
                    id="catalog-sort" 
                    className="filter-select"
                    style={{ width: '200px' }}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="default">По умолчанию</option>
                    <option value="price-asc">Сначала дешевые</option>
                    <option value="price-desc">Сначала дорогие</option>
                    <option value="shots-desc">По залпам (убывание)</option>
                    <option value="name-asc">По названию (А-Я)</option>
                  </select>
                </div>
              </div>

              {/* Products Cards Grid */}
              {filteredProducts.length > 0 ? (
                <div className="products-grid">
                  {filteredProducts.map(product => {
                    const parsedVideo = parseVideoUrl(product.video_url);
                    const hasDiscount = product.old_price && product.old_price > product.price;
                    const discountPercent = hasDiscount 
                      ? Math.round(((product.old_price - product.price) / product.old_price) * 100) 
                      : 0;

                    return (
                      <article key={product.id} className="product-card">
                        {/* Status Badges */}
                        <div className="card-badges">
                          {hasDiscount && (
                            <span className="badge badge-discount">-{discountPercent}%</span>
                          )}
                          {product.price > 15000 && (
                            <span className="badge badge-hit">Хит</span>
                          )}
                          {product.article && product.article.startsWith('БС') && (
                            <span className="badge badge-new">Новинка</span>
                          )}
                        </div>

                        {/* Product visual placeholder */}
                        <div className="product-visual">
                          {playingVideoId === product.id && parsedVideo ? (
                            parsedVideo.type === 'embed' ? (
                              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                                <iframe 
                                  src={parsedVideo.embedUrl}
                                  title={`Видео ${product.name}`}
                                  width="100%"
                                  height="100%"
                                  frameBorder="0"
                                  allow="autoplay; encrypted-media"
                                  allowFullScreen
                                  style={{ borderRadius: 'var(--radius-md)', display: 'block' }}
                                />
                                <button 
                                  className="btn-close-inline"
                                  onClick={(e) => { e.stopPropagation(); setPlayingVideoId(null); }}
                                  aria-label="Закрыть видео"
                                  style={{
                                    position: 'absolute',
                                    top: '4px',
                                    right: '4px',
                                    background: 'rgba(0,0,0,0.7)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '24px',
                                    height: '24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    zIndex: 10
                                  }}
                                >
                                  <X size={12} />
                                </button>
                              </div>
                            ) : (
                              <div className="video-fallback-inline" style={{ padding: '0.5rem', textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white', marginBottom: '0.5rem' }}>{parsedVideo.provider} Video</span>
                                <a 
                                  href={parsedVideo.linkUrl} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className="btn-primary" 
                                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', textDecoration: 'none', fontWeight: 'bold' }}
                                >
                                  Смотреть
                                </a>
                                <button 
                                  className="btn-close-inline"
                                  onClick={(e) => { e.stopPropagation(); setPlayingVideoId(null); }}
                                  style={{
                                    position: 'absolute',
                                    top: '4px',
                                    right: '4px',
                                    background: 'rgba(0,0,0,0.7)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '24px',
                                    height: '24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    zIndex: 10
                                  }}
                                >
                                  <X size={12} />
                                </button>
                              </div>
                            )
                          ) : (
                            <>
                              <div className="product-visual-spark" style={{ top: '20px', left: '30px' }} />
                              <div className="product-visual-spark" style={{ bottom: '30px', right: '40px', animationDelay: '1s' }} />
                              <Sparkles className="product-visual-icon" />
                            </>
                          )}
                        </div>

                        {/* Details */}
                        <div className="product-art">Арт: {product.article}</div>
                        <h3 className="product-name">{product.name}</h3>

                        {/* Specs list */}
                        <div className="product-specs">
                          <div className="spec-item">
                            <span className="spec-label">Залпов:</span>
                            <span className="spec-val">{product.shots ? `${product.shots} шт.` : '—'}</span>
                          </div>
                          <div className="spec-item">
                            <span className="spec-label">Калибр:</span>
                            <span className="spec-val">{product.caliber ? `${product.caliber}"` : '—'}</span>
                          </div>
                          <div className="spec-item" style={{ gridColumn: 'span 2', marginTop: '4px' }}>
                            <span className="spec-label">Фасовка / Тип:</span>
                            <span className="spec-val">{product.packing || product.subcategory_name}</span>
                          </div>
                        </div>

                        {/* Pricing */}
                        <div className="product-pricing">
                          <span className="price-current">{product.price.toLocaleString()} ₽</span>
                          {hasDiscount && (
                            <span className="price-old">{product.old_price.toLocaleString()} ₽</span>
                          )}
                        </div>

                        {/* Card CTA Actions */}
                        <div className="card-actions">
                          <button 
                            className="btn-add-cart"
                            onClick={() => addToCart(product)}
                            aria-label={`Добавить товар "${product.name}" в корзину`}
                          >
                            <Plus size={16} aria-hidden="true" />
                            В корзину
                          </button>
                          
                          {parsedVideo && (
                            <button 
                              className={`btn-video ${playingVideoId === product.id ? 'active' : ''}`}
                              onClick={() => {
                                if (parsedVideo.type === 'embed') {
                                  setPlayingVideoId(playingVideoId === product.id ? null : product.id);
                                } else {
                                  setActiveVideo({ name: product.name, url: product.video_url, parsed: parsedVideo });
                                }
                              }}
                              aria-label={`Смотреть видео салюта "${product.name}"`}
                              title="Смотреть видео"
                            >
                              {playingVideoId === product.id ? <X size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="premium-empty-state search-empty">
                  <div className="empty-icon-wrapper">
                    <Search className="empty-icon-animated" size={40} />
                  </div>
                  <h4 className="empty-state-title">Товары не найдены</h4>
                  <p className="empty-state-desc">
                    Мы не смогли найти салюты с выбранными вами фильтрами и ключевыми словами. Попробуйте сбросить настройки фильтрации или изменить параметры поиска.
                  </p>
                  <button className="btn-primary empty-reset-btn" onClick={resetFilters}>
                    Сбросить фильтры
                  </button>
                </div>
              )}
            </section>
          </div>
        )}

        {/* ==========================================================================
           PAGE 3: EVENTS AND SERVICES VIEW
           ========================================================================== */}
        {currentPage === 'events' && (
          <div className="landing-section">
            <div className="events-block-details">
              
              {/* Event Intro Block */}
              <div className="events-intro-card">
                <div className="events-intro-text">
                  <h3>Профессиональные пиротехнические шоу</h3>
                  <p>
                    Компания «Моссалют» организует мероприятия любого масштаба: от волшебных гендер-пати до грандиозных свадебных и городских фейерверков. Мы берем на себя все заботы от подготовки площадки до запуска и уборки.
                  </p>
                  <ul style={{ color: 'hsl(var(--text-secondary))', marginBottom: '1.5rem', paddingLeft: '1.25rem' }}>
                    <li>100% безопасное оборудование с радиоуправлением</li>
                    <li>Все необходимые лицензии и сертификаты качества</li>
                    <li>Опытные сертифицированные пиротехники</li>
                    <li>Индивидуальный сценарий под каждый бюджет</li>
                  </ul>
                </div>
                <div className="product-visual" style={{ height: '240px' }}>
                  <Sparkles size={64} style={{ color: 'hsl(var(--accent-gold))', opacity: 0.6 }} />
                </div>
              </div>

              {/* Specific Services Listing */}
              <div className="events-services-list">
                <div className="service-card">
                  <div className="service-icon-container">
                    <Sparkles size={24} />
                  </div>
                  <h4 className="service-title">Гендер-Пати (Gender Party)</h4>
                  <p className="service-desc">
                    Запуск цветного дыма (розовый/голубой) или ночных веерных батарей "Мальчик или Девочка". Полная секретность до момента запуска!
                  </p>
                </div>
                
                <div className="service-card">
                  <div className="service-icon-container">
                    <Sparkles size={24} />
                  </div>
                  <h4 className="service-title">Свадебная дорожка из фонтанов</h4>
                  <p className="service-desc">
                    Холодные сценические фонтаны (серебряные или золотые снопы искр от 2 до 6 метров), запускаемые синхронно по радиоканалу для танца молодых.
                  </p>
                </div>

                <div className="service-card">
                  <div className="service-icon-container">
                    <Sparkles size={24} />
                  </div>
                  <h4 className="service-title">Огненные сердца и буквы</h4>
                  <p className="service-desc">
                    Свечение пиротехнических фигур в виде сердец, инициалов или цифр, дополненное динамическими вертушками и фонтанами.
                  </p>
                </div>
              </div>

              {/* Event application form */}
              <div className="event-form-section" id="event-form">
                <h3 className="form-title">Заявка на проведение мероприятия</h3>
                <p className="form-subtitle">Оставьте контакты, и мы перезвоним для составления сценария</p>
                
                {isEventSuccess ? (
                  <div className="cart-empty-state" style={{ color: 'hsl(var(--accent-gold))' }}>
                    <CheckCircle size={48} />
                    <h4>Заявка успешно отправлена!</h4>
                    <p>Наш пиротехник свяжется с вами в течение 10 минут по указанному телефону.</p>
                    <button className="btn-secondary" onClick={() => setIsEventSuccess(false)} style={{ marginTop: '1rem' }}>Отправить еще одну</button>
                  </div>
                ) : (
                  <form onSubmit={handleEventSubmit}>
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor="evt-name" className="spec-label">Ваше Имя *</label>
                        <input 
                          id="evt-name"
                          type="text" 
                          required 
                          className="form-input" 
                          placeholder="Иван" 
                          value={eventTypeName}
                          onChange={(e) => setEventTypeName(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="evt-phone" className="spec-label">Телефон *</label>
                        <input 
                          id="evt-phone"
                          type="tel" 
                          required 
                          className="form-input" 
                          placeholder="+7 (999) 999-99-99" 
                          value={eventPhone}
                          onChange={(e) => setEventPhone(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="evt-type" className="spec-label">Тип мероприятия</label>
                        <select 
                          id="evt-type"
                          className="form-select"
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value)}
                        >
                          <option>Гендер-пати</option>
                          <option>Свадьба</option>
                          <option>День Рождения / Юбилей</option>
                          <option>Корпоратив / Новый год</option>
                          <option>Городское шоу</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="evt-date" className="spec-label">Желаемая дата</label>
                        <input 
                          id="evt-date"
                          type="date" 
                          className="form-input" 
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                        />
                      </div>
                      <div className="form-group-full">
                        <label htmlFor="evt-details" className="spec-label">Детали и пожелания</label>
                        <textarea 
                          id="evt-details"
                          rows="4" 
                          className="form-textarea" 
                          placeholder="Укажите место проведения, длительность шоу или другие важные детали..."
                          value={eventDetails}
                          onChange={(e) => setEventDetails(e.target.value)}
                        />
                      </div>
                    </div>
                    <button type="submit" className="btn-form-submit">
                      Получить расчет сметы бесплатно
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        )}

      </div>

      {/* REVIEWS SECTION (Global on bottom of landing, or accessible) */}
      <section className="reviews-section" id="reviews" aria-label="Отзывы клиентов">
        <div className="reviews-header">
          <h2 className="reviews-title">Отзывы наших клиентов</h2>
          <p style={{ color: 'hsl(var(--text-secondary))' }}>Честные мнения людей, которые уже зажгли с нами праздники</p>
        </div>

        <div className="reviews-grid">
          
          {/* Reviews list */}
          <div className="reviews-list">
            {reviews.map(rev => (
              <article key={rev.id} className="review-card">
                <div className="review-top">
                  <span className="review-author">{rev.author}</span>
                  <span className="review-date">{rev.date}</span>
                </div>
                <div className="stars-rating" aria-label={`Оценка ${rev.rating} из 5`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      className="star-icon" 
                      style={{ color: i < rev.rating ? 'hsl(var(--accent-gold))' : 'hsl(var(--text-muted))' }} 
                    />
                  ))}
                </div>
                <p className="review-text">{rev.text}</p>
              </article>
            ))}
          </div>

          {/* Yandex review CTA Panel */}
          <div className="add-review-panel yandex-cta-panel">
            <h3 className="add-review-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Star style={{ color: 'hsl(var(--accent-gold))', fill: 'hsl(var(--accent-gold))' }} size={24} />
              Оставить отзыв
            </h3>
            <p className="yandex-cta-text" style={{ margin: '1rem 0 1.5rem 0', lineHeight: '1.6', color: 'hsl(var(--text-secondary))' }}>
              Мы стремимся предоставлять лучший сервис по продаже пиротехники. Пожалуйста, напишите ваше честное мнение о нашей продукции непосредственно в нашей карточке на <strong>Яндекс Картах</strong>. 
            </p>
            <p className="yandex-cta-subtext" style={{ marginBottom: '2rem', fontSize: '0.85rem', color: 'hsl(var(--text-muted))' }}>
              Все отзывы проходят официальную модерацию Яндекса, что гарантирует их достоверность и прозрачность.
            </p>
            
            <a 
              href="https://yandex.ru/maps/org/mossalyut/96482948874/reviews/?add-review=true" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary yandex-review-btn" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '0.75rem',
                textDecoration: 'none',
                padding: '1rem',
                fontSize: '1.05rem',
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #fc0 0%, #ffb300 100%)',
                color: '#000',
                borderRadius: '8px',
                boxShadow: '0 0 15px rgba(255, 204, 0, 0.4)'
              }}
            >
              Написать отзыв на Яндексе
              <ArrowRight size={18} />
            </a>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-grid">
          
          <div className="footer-brand">
            <div className="brand" style={{ marginBottom: '0.5rem' }}>
              <div className="logo-icon-container" style={{ width: '36px', height: '36px' }}>
                <Sparkles className="logo-icon" style={{ width: '18px', height: '18px' }} />
              </div>
              <div className="logo-text" style={{ fontSize: '1.3rem' }}>
                МОССАЛЮТ
                <span className="logo-sub" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>Пиротехника премиум</span>
              </div>
            </div>
            <p className="footer-brand-desc">
              Продажа качественной, сертифицированной пиротехники в Москве. Оптовые и розничные поставки.
            </p>
            <div style={{ color: 'hsl(var(--text-muted))', fontSize: '0.85rem' }}>
              ИНН: 772412345678 <br />
              ОГРН: 1207700123456
            </div>
          </div>

          <div className="footer-tabbed-info">
            <div className="footer-info-tabs" role="tablist">
              <button 
                className={`footer-tab-btn ${footerInfoTab === 'delivery' ? 'active' : ''}`}
                onClick={() => setFooterInfoTab('delivery')}
                role="tab"
                aria-selected={footerInfoTab === 'delivery'}
              >
                <Truck size={14} style={{ marginRight: '0.35rem', display: 'inline' }} />
                Доставка
              </button>
              <button 
                className={`footer-tab-btn ${footerInfoTab === 'payment' ? 'active' : ''}`}
                onClick={() => setFooterInfoTab('payment')}
                role="tab"
                aria-selected={footerInfoTab === 'payment'}
              >
                <CreditCard size={14} style={{ marginRight: '0.35rem', display: 'inline' }} />
                Оплата
              </button>
              <button 
                className={`footer-tab-btn ${footerInfoTab === 'guarantees' ? 'active' : ''}`}
                onClick={() => setFooterInfoTab('guarantees')}
                role="tab"
                aria-selected={footerInfoTab === 'guarantees'}
              >
                <ShieldCheck size={14} style={{ marginRight: '0.35rem', display: 'inline' }} />
                Гарантии
              </button>
            </div>

            <div className="footer-tab-content">
              {footerInfoTab === 'delivery' && (
                <div>
                  <p>Мы доставляем фейерверки по всей Москве и Московской области:</p>
                  <ul>
                    <li><strong>Район Ховрино и Бусиново (ул. Маршала Федоренко):</strong> Доставка бесплатная при заказе от 3000 рублей. В остальных случаях — 300 руб.</li>
                    <li><strong>По Москве (в пределах МКАД):</strong> Бесплатно при заказе от 7000 рублей. Доставка осуществляется на следующий день или день в день по согласованию.</li>
                    <li><strong>Самовывоз:</strong> Вы можете бесплатно забрать заказ в нашем магазине на ул. Маршала Федоренко, 12. Предварительно согласуйте визит.</li>
                  </ul>
                </div>
              )}
              {footerInfoTab === 'payment' && (
                <div>
                  <p>Мы предлагаем удобные способы оплаты праздничной пиротехники:</p>
                  <ul>
                    <li><strong>Наличными курьеру:</strong> При получении вашего заказа и проверке комплектности.</li>
                    <li><strong>Банковской картой:</strong> Через мобильный терминал у курьера, либо при оформлении самовывоза.</li>
                    <li><strong>Переводом по СБП:</strong> Быстрая оплата на расчетный счет компании по QR-коду со скидкой 2%.</li>
                    <li><strong>Безналичный расчет (для юрлиц):</strong> Выставляем счета с НДС / без НДС, предоставляем полный пакет закрывающих документов.</li>
                  </ul>
                </div>
              )}
              {footerInfoTab === 'guarantees' && (
                <div>
                  <p>Безопасность праздника — наш главный приоритет:</p>
                  <ul>
                    <li><strong>Сертификация:</strong> Вся пиротехника имеет обязательные сертификаты соответствия Таможенного союза 1–3 класса опасности.</li>
                    <li><strong>Контроль сроков:</strong> Мы тщательно следим за датами годности. Никакой просроченной продукции.</li>
                    <li><strong>Обмен и возврат:</strong> Если изделие не сработало (брак производства), мы полностью компенсируем его стоимость или заменим на аналогичное при предоставлении видеозаписи запуска.</li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="footer-contacts">
            <h3 className="footer-title">Контакты</h3>
            <a href="tel:+79855455800" className="contact-link-item">
              <Phone size={16} />
              +7 (985) 545-58-00
            </a>
            <a href="https://wa.me/79855455800" className="contact-link-item" target="_blank" rel="noopener noreferrer">
              <MessageSquare size={16} aria-hidden="true" />
              <span style={{ borderBottom: '1px dashed currentColor' }}>Написать в WhatsApp</span>
            </a>
            <div className="contact-link-item">
              <MapPin size={16} />
              г. Москва, ул. Маршала Федоренко, д. 12
            </div>
            <div className="contact-link-item">
              <Clock size={16} />
              09:00 - 22:00 ежедневно
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Моссалют. Все права защищены. Запуск пиротехники лицам младше 16 лет запрещен.</span>
          <a href="#top" style={{ color: 'inherit', textDecoration: 'none', fontWeight: 600 }}>Наверх &uarr;</a>
        </div>
      </footer>

      {/* DYNAMIC VIDEO MODAL OVERLAY */}
      {activeVideo && (
        <div className="modal-overlay" onClick={() => setActiveVideo(null)} role="dialog" aria-modal="true" aria-labelledby="video-modal-title">
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal-header">
              <span id="video-modal-title" className="video-modal-title">Видео салюта: {activeVideo.name}</span>
              <button className="btn-close" onClick={() => setActiveVideo(null)} aria-label="Закрыть модальное окно">
                <X size={20} />
              </button>
            </div>
            
            {activeVideo.parsed.type === 'embed' ? (
              <div className="video-iframe-container">
                <iframe 
                  className="video-iframe"
                  src={activeVideo.parsed.embedUrl}
                  title={`Видеоролик демонстрации салюта ${activeVideo.name}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="video-fallback-card-premium">
                <div className="fallback-player-frame">
                  <div className="player-overlay-gradient"></div>
                  <div className="play-button-pulsing" onClick={() => window.open(activeVideo.parsed.linkUrl, '_blank')}>
                    <Play className="pulsing-icon" size={32} />
                  </div>
                  <div className="player-brand-badge">{activeVideo.parsed.provider} Video</div>
                </div>
                <div className="fallback-premium-details">
                  <h4 className="fallback-premium-title">Интерактивный плеер {activeVideo.parsed.provider}</h4>
                  <p className="fallback-premium-desc">
                    В связи с политикой безопасности платформы {activeVideo.parsed.provider}, воспроизведение видео во фреймах ограничено. Нажмите кнопку ниже, чтобы запустить официальную демонстрацию во внешнем окне.
                  </p>
                  <a 
                    href={activeVideo.parsed.linkUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-primary fallback-premium-btn"
                  >
                    Открыть плеер {activeVideo.parsed.provider}
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SHOPPING CART DRAWER PANEL */}
      {isCartOpen && (
        <>
          <div className="cart-drawer-overlay" onClick={() => setIsCartOpen(false)} />
          <div 
            className="cart-drawer slide-in" 
            ref={cartDrawerRef}
            role="dialog" 
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            <div className="cart-drawer-header">
              <h2 id="cart-title" className="cart-drawer-title">
                <ShoppingBag size={24} />
                Ваша корзина
              </h2>
              <button className="btn-close" onClick={() => setIsCartOpen(false)} aria-label="Закрыть корзину">
                <X size={24} />
              </button>
            </div>

            <div className="cart-items-container">
              {cart.length > 0 ? (
                cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-visual">
                      <Sparkles size={24} />
                    </div>
                    
                    <div>
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-art">Арт: {item.article}</div>
                      
                      <div className="cart-item-qty">
                        <button 
                          className="qty-btn" 
                          onClick={() => updateCartQuantity(item.id, -1)}
                          aria-label={`Уменьшить количество товара ${item.name}`}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="qty-val" aria-live="polite">{item.quantity} шт</span>
                        <button 
                          className="qty-btn" 
                          onClick={() => updateCartQuantity(item.id, 1)}
                          aria-label={`Увеличить количество товара ${item.name}`}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-price-block">
                      <button 
                        className="btn-remove-item"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Удалить товар ${item.name} из корзины`}
                        title="Удалить из корзины"
                      >
                        <Trash2 size={16} />
                      </button>
                      <span className="cart-item-total">{(item.price * item.quantity).toLocaleString()} ₽</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="premium-empty-state cart-empty">
                  <div className="empty-icon-wrapper">
                    <ShoppingBag className="empty-icon-animated" size={40} />
                  </div>
                  <h4 className="empty-state-title">Ваша корзина пуста</h4>
                  <p className="empty-state-desc">
                    Вы еще не добавили ни одного салюта. Изучите наш праздничный каталог и выберите яркую пиротехнику для вашего шоу!
                  </p>
                  <button className="btn-primary" onClick={() => setIsCartOpen(false)}>
                    Перейти к покупкам
                  </button>
                </div>
              )}
            </div>

            {/* Cart Checkout block */}
            {cart.length > 0 && (
              <div className="cart-checkout-block">
                <div className="cart-summary-row">
                  <span>Итого к оплате:</span>
                  <span className="cart-summary-total">{cartTotal.toLocaleString()} ₽</span>
                </div>
                
                <form className="checkout-form" onSubmit={handleCheckoutSubmit}>
                  <div className="form-group">
                    <label htmlFor="chk-name" className="sr-only">Ваше Имя</label>
                    <input 
                      id="chk-name"
                      type="text" 
                      required 
                      className="form-input" 
                      placeholder="Ваше Имя"
                      value={checkoutName}
                      onChange={(e) => setCheckoutName(e.target.value)}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="chk-phone" className="sr-only">Номер телефона</label>
                    <input 
                      id="chk-phone"
                      type="tel" 
                      required 
                      className="form-input" 
                      placeholder="Номер телефона (+7...)"
                      value={checkoutPhone}
                      onChange={(e) => setCheckoutPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="chk-address" className="sr-only">Адрес доставки</label>
                    <input 
                      id="chk-address"
                      type="text" 
                      required 
                      className="form-input" 
                      placeholder="Адрес доставки или Самовывоз"
                      value={checkoutAddress}
                      onChange={(e) => setCheckoutAddress(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="chk-notes" className="sr-only">Комментарий к заказу</label>
                    <input 
                      id="chk-notes"
                      type="text" 
                      className="form-input" 
                      placeholder="Комментарий к заказу (дата события)"
                      value={checkoutNotes}
                      onChange={(e) => setCheckoutNotes(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn-checkout-submit">
                    Оформить заказ
                  </button>
                </form>
              </div>
            )}
          </div>
        </>
      )}

      {/* CHECKOUT SUCCESS MODAL */}
      {isCheckoutSuccess && (
        <div className="modal-overlay" onClick={() => setIsCheckoutSuccess(false)} role="dialog" aria-modal="true">
          <div className="success-modal" onClick={(e) => e.stopPropagation()}>
            <div className="success-icon-container">
              <CheckCircle size={40} />
            </div>
            
            <div className="fallback-text">
              <h3 style={{ fontSize: '1.6rem', color: 'white', marginBottom: '0.5rem' }}>Заказ успешно принят!</h3>
              <p style={{ color: 'hsl(var(--text-secondary))', marginBottom: '1.5rem' }}>
                Спасибо за заказ. Менеджер магазина «Моссалют» уже обрабатывает его и перезвонит вам в течение 5 минут для подтверждения доставки или подготовки самовывоза.
              </p>
              
              <div className="success-code">{orderCode}</div>
            </div>

            <button className="btn-primary" onClick={() => setIsCheckoutSuccess(false)} style={{ width: '100%' }}>
              Отлично, жду звонка
            </button>
          </div>
        </div>
      )}

      {/* QUICK CALLBACK SUCCESS MODAL */}
      {isQuickConsultSuccess && (
        <div className="modal-overlay" onClick={() => setIsQuickConsultSuccess(false)} role="dialog" aria-modal="true">
          <div className="success-modal" onClick={(e) => e.stopPropagation()}>
            <div className="success-icon-container" style={{ background: 'hsla(var(--accent-cyan), 0.1)', color: 'hsl(var(--accent-cyan))' }}>
              <CheckCircle size={40} />
            </div>
            
            <div className="fallback-text">
              <h3 style={{ fontSize: '1.6rem', color: 'white', marginBottom: '0.5rem' }}>Заявка отправлена!</h3>
              <p style={{ color: 'hsl(var(--text-secondary))', marginBottom: '1.5rem' }}>
                Спасибо! Наш эксперт-пиротехник свяжется с вами в течение 5 минут для консультации по выбору фейерверков.
              </p>
            </div>

            <button className="btn-primary" onClick={() => setIsQuickConsultSuccess(false)} style={{ width: '100%', background: 'hsl(var(--accent-cyan))', color: 'black' }}>
              Закрыть окно
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
