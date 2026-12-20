import ResidentsPage from './pages/ResidentsPage.jsx'
import FinancePage from './pages/FinancePage.jsx'
import { useEffect, useState } from 'react'
import {
  LayoutDashboard, Building2, Users, Wallet, CreditCard,
  Wrench, Megaphone, Settings, FileBarChart, Bell,
  Search, Menu, X, ChevronDown, ChevronLeft, ArrowUpLeft,
  ArrowDownRight, Plus, MoreHorizontal, Clock3, CheckCircle2,
  AlertCircle, CalendarDays, Receipt, Home, CircleHelp,
  TrendingUp, Sparkles, LogOut, UserRound, SlidersHorizontal,
  CircleDollarSign, Activity, ShieldCheck
} from 'lucide-react'
import './App.css'



const menuGroups = [
  {
    title: 'مدیریت ساختمان',
    items: [
      { id: 'dashboard', label: 'داشبورد', icon: LayoutDashboard },
      { id: 'building', label: 'اطلاعات ساختمان', icon: Building2 },
      { id: 'residents', label: 'واحدها و ساکنین', icon: Users },
    ],
  },
  {
    title: 'امور مالی',
    items: [
      { id: 'finance', label: 'مدیریت مالی', icon: Wallet },
      { id: 'payments', label: 'پرداخت‌ها و شارژ', icon: CreditCard },
    ],
  },
  {
    title: 'خدمات ساختمان',
    items: [
      { id: 'maintenance', label: 'درخواست تعمیرات', icon: Wrench, badge: '۳' },
      { id: 'announcements', label: 'اطلاعیه‌ها', icon: Megaphone },
    ],
  },
  {
    title: 'گزارش و تنظیمات',
    items: [
      { id: 'reports', label: 'گزارش‌ها', icon: FileBarChart },
      { id: 'settings', label: 'تنظیمات', icon: Settings },
    ],
  },
]

const stats = [
  {
    title: 'موجودی صندوق',
    value: '۱۲۸,۵۰۰,۰۰۰',
    unit: 'تومان',
    change: '+۱۲.۸٪',
    positive: true,
    icon: Wallet,
    color: 'violet',
    note: 'نسبت به ماه گذشته',
  },
  {
    title: 'شارژ پرداخت‌نشده',
    value: '۲۴,۸۰۰,۰۰۰',
    unit: 'تومان',
    change: '۸ واحد',
    positive: false,
    icon: Receipt,
    color: 'orange',
    note: 'واحد دارای بدهی',
  },
  {
    title: 'تعداد واحدها',
    value: '۴۸',
    unit: 'واحد',
    change: '۹۲٪',
    positive: true,
    icon: Building2,
    color: 'blue',
    note: 'واحدهای فعال',
  },
  {
    title: 'درخواست‌های باز',
    value: '۳',
    unit: 'درخواست',
    change: '۲ فوری',
    positive: false,
    icon: Wrench,
    color: 'pink',
    note: 'نیازمند پیگیری',
  },
]

const activities = [
  {
    title: 'پرداخت شارژ واحد ۱۲',
    detail: 'محمد رضایی · طبقه سوم',
    time: '۱۰ دقیقه پیش',
    amount: '+۲,۵۰۰,۰۰۰ تومان',
    type: 'success',
    icon: CreditCard,
  },
  {
    title: 'ثبت درخواست تعمیرات',
    detail: 'واحد ۲۴ · مشکل لوله‌کشی',
    time: '۳۵ دقیقه پیش',
    amount: 'در انتظار بررسی',
    type: 'warning',
    icon: Wrench,
  },
  {
    title: 'انتشار اطلاعیه جدید',
    detail: 'مدیریت ساختمان',
    time: '۲ ساعت پیش',
    amount: 'اطلاعیه',
    type: 'info',
    icon: Megaphone,
  },
  {
    title: 'پرداخت شارژ واحد ۸',
    detail: 'علی محمدی · طبقه دوم',
    time: '۴ ساعت پیش',
    amount: '+۲,۵۰۰,۰۰۰ تومان',
    type: 'success',
    icon: CreditCard,
  },
]

const requests = [
  {
    title: 'نشتی آب در پارکینگ',
    unit: 'واحد ۲۴ · طبقه چهارم',
    priority: 'فوری',
    status: 'در انتظار بررسی',
    color: 'danger',
  },
  {
    title: 'خرابی چراغ راهرو',
    unit: 'طبقه دوم',
    priority: 'متوسط',
    status: 'در حال انجام',
    color: 'warning',
  },
  {
    title: 'سرویس آسانسور',
    unit: 'مشاعات ساختمان',
    priority: 'عادی',
    status: 'برنامه‌ریزی شده',
    color: 'success',
  },
]

const chartValues = [38, 55, 45, 70, 58, 84, 66, 94, 72, 88, 76, 100]
const chartLabels = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور']

function formatPersianDate() {
  return new Intl.DateTimeFormat('fa-IR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

function Brand() {
  return (
    <div className="brand">
      <div className="brand-symbol">
        <Building2 size={24} strokeWidth={2.2} />
        <span />
      </div>
      <div className="brand-copy">
        <strong>بوم‌یار</strong>
        <span>مدیریت هوشمند ساختمان</span>
      </div>
    </div>
  )
}

function Sidebar({ active, setActive, open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" onClick={onClose} aria-label="بستن منو" />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="sidebar-top">
          <Brand />
          <button className="mobile-close icon-button" onClick={onClose} aria-label="بستن">
            <X size={20} />
          </button>
        </div>

        <button className="building-switcher">
          <div className="building-avatar"><Building2 size={19} /></div>
          <div className="building-switcher-copy">
            <strong>ساختمان آفتاب</strong>
            <span>مدیر ساختمان</span>
          </div>
          <ChevronDown size={17} />
        </button>

        <nav className="sidebar-navigation">
          {menuGroups.map((group) => (
            <div className="nav-group" key={group.title}>
              <span className="nav-group-title">{group.title}</span>
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    className={`nav-item ${active === item.id ? 'active' : ''}`}
                    onClick={() => {
                      setActive(item.id)
                      onClose()
                    }}
                  >
                    <Icon size={19} strokeWidth={1.8} />
                    <span>{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                    {active === item.id && <span className="active-indicator" />}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon"><CircleHelp size={19} /></div>
            <strong>به کمک نیاز داری؟</strong>
            <p>تیم پشتیبانی بوم‌یار کنارته.</p>
            <button type="button">
              ارتباط با پشتیبانی <ArrowUpLeft size={15} />
            </button>
          </div>

          <button className="profile-card">
            <div className="profile-avatar">م</div>
            <div className="profile-copy">
              <strong>مدیر ساختمان</strong>
              <span>مدیر کل</span>
            </div>
            <MoreHorizontal size={20} />
          </button>
        </div>
      </aside>
    </>
  )
}

function Topbar({
  onMenu,
  notifications,
  onMarkAllRead,
  onMarkRead,
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectResult,
}) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const unreadCount = notifications.filter((item) => !item.read).length

  return (
    <header className="topbar">
      <div className="topbar-right">
        <button
          className="mobile-menu icon-button"
          onClick={onMenu}
          aria-label="باز کردن منو"
        >
          <Menu size={21} />
        </button>

        <div className="breadcrumb">
          <span>مدیریت ساختمان</span>
          <ChevronLeft size={15} />
          <strong>داشبورد</strong>
        </div>
      </div>

      <div className="topbar-left">
        <div className="search-container">
          <label className="search-box">
            <Search size={18} />
            <input
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onChange={(event) => {
                onSearchChange(event.target.value)
                setSearchOpen(true)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setSearchOpen(false)
                if (event.key === 'Enter' && searchResults.length > 0) {
                  onSelectResult(searchResults[0])
                  setSearchOpen(false)
                }
              }}
              placeholder="جستجو در بوم‌یار..."
            />
            <kbd>Ctrl K</kbd>
          </label>

          {searchOpen && searchQuery.trim() && (
            <div className="search-dropdown">
              <div className="dropdown-heading">نتایج جستجو</div>

              {searchResults.length > 0 ? (
                searchResults.map((result) => {
                  const Icon = result.icon

                  return (
                    <button
                      className="search-result"
                      key={result.id}
                      onClick={() => {
                        onSelectResult(result)
                        setSearchOpen(false)
                      }}
                    >
                      <span className="search-result-icon">
                        <Icon size={17} />
                      </span>
                      <span>
                        <strong>{result.title}</strong>
                        <small>{result.description}</small>
                      </span>
                      <ChevronLeft size={15} />
                    </button>
                  )
                })
              ) : (
                <div className="dropdown-empty">
                  نتیجه‌ای برای این عبارت پیدا نشد.
                </div>
              )}
            </div>
          )}
        </div>

        <div className="notification-container">
          <button
            className="icon-button notification-button"
            aria-label="اعلان‌ها"
            aria-expanded={notificationsOpen}
            onClick={() => {
              setNotificationsOpen((previous) => !previous)
              setSearchOpen(false)
            }}
          >
            <Bell size={20} />
            {unreadCount > 0 && <i />}
          </button>

          {notificationsOpen && (
            <div className="notification-dropdown">
              <div className="notification-heading">
                <div>
                  <strong>اعلان‌ها</strong>
                  <span>{unreadCount} اعلان خوانده‌نشده</span>
                </div>

                <button onClick={onMarkAllRead}>
                  خواندن همه
                </button>
              </div>

              <div className="notification-list">
                {notifications.length > 0 ? (
                  notifications.map((notification) => {
                    const Icon = notification.icon

                    return (
                      <button
                        key={notification.id}
                        className={`notification-item ${notification.read ? 'is-read' : ''}`}
                        onClick={() => onMarkRead(notification.id)}
                      >
                        <span className={`notification-icon ${notification.color}`}>
                          <Icon size={18} />
                        </span>

                        <span className="notification-copy">
                          <strong>{notification.title}</strong>
                          <small>{notification.description}</small>
                          <small className="notification-time">
                            {notification.time}
                          </small>
                        </span>

                        {!notification.read && (
                          <span className="notification-unread-dot" />
                        )}
                      </button>
                    )
                  })
                ) : (
                  <div className="dropdown-empty">
                    اعلانی وجود ندارد.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="topbar-date">
          <CalendarDays size={17} />
          <span>{formatPersianDate()}</span>
        </div>
      </div>
    </header>
  )
}
function WelcomeSection({ onNewRequest }) {
  return (
    <section className="welcome-section">
      <div>
        <div className="eyebrow"><Sparkles size={15} /> مرکز مدیریت ساختمان</div>
        <h1>روز بخیر، مدیر عزیز <span>✦</span></h1>
        <p>اینجا می‌تونی همه چیز ساختمان رو یک‌جا مدیریت و بررسی کنی.</p>
      </div>
      <button className="primary-button" onClick={onNewRequest}>
        <Plus size={19} />
        ثبت درخواست جدید
      </button>
    </section>
  )
}
function StatCard({ item }) {
  const Icon = item.icon
  return (
    <article className={`stat-card stat-${item.color}`}>
      <div className="stat-top">
        <div className="stat-icon"><Icon size={21} strokeWidth={1.9} /></div>
        <button className="stat-more icon-button" aria-label="گزینه‌های بیشتر">
          <MoreHorizontal size={20} />
        </button>
      </div>
      <p className="stat-title">{item.title}</p>
      <div className="stat-number">
        <strong>{item.value}</strong>
        <span>{item.unit}</span>
      </div>
      <div className="stat-bottom">
        <span className={`stat-change ${item.positive ? 'positive' : 'negative'}`}>
          {item.positive ? <TrendingUp size={14} /> : <AlertCircle size={14} />}
          {item.change}
        </span>
        <span>{item.note}</span>
      </div>
      <div className="stat-glow" />
    </article>
  )
}

function FinanceChart() {
  const [period, setPeriod] = useState('۶ ماه اخیر')
  const points = chartValues.map((value, index) => {
    const x = 25 + index * 67
    const y = 175 - value * 1.35
    return `${x},${y}`
  }).join(' ')

  const areaPoints = `25,180 ${points} 762,180`

  return (
    <section className="glass-panel finance-panel">
      <div className="panel-heading">
        <div>
          <span className="section-kicker">گزارش مالی</span>
          <h2>روند درآمد ساختمان</h2>
          <p>نمای کلی از وضعیت درآمد در ماه‌های اخیر</p>
        </div>
        <button className="select-button" onClick={() => setPeriod(period === '۶ ماه اخیر' ? '۱۲ ماه اخیر' : '۶ ماه اخیر')}>
          {period} <ChevronDown size={16} />
        </button>
      </div>

      <div className="chart-summary">
        <div>
          <strong>۱۸۶,۴۰۰,۰۰۰</strong>
          <span>تومان درآمد ثبت‌شده</span>
        </div>
        <span className="chart-growth"><TrendingUp size={15} /> ۱۸.۶٪ رشد</span>
      </div>

      <div className="chart-wrap">
        <div className="chart-y-labels">
          <span>۱۰۰M</span><span>۷۵M</span><span>۵۰M</span><span>۲۵M</span><span>۰</span>
        </div>
        <svg className="finance-chart" viewBox="0 0 790 205" role="img" aria-label="نمودار نمایشی درآمد ساختمان">
          <defs>
            <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#7888f5" stopOpacity=".28" />
              <stop offset="100%" stopColor="#7888f5" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="chartLine" x1="0" x2="1">
              <stop offset="0%" stopColor="#9b83ed" />
              <stop offset="100%" stopColor="#5f78ed" />
            </linearGradient>
          </defs>
          {[12, 52, 92, 132, 172].map((y) => (
            <line key={y} x1="20" y1={y} x2="770" y2={y} className="chart-grid-line" />
          ))}
          <polygon points={areaPoints} fill="url(#chartFill)" />
          <polyline points={points} fill="none" stroke="url(#chartLine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {chartValues.map((value, index) => (
            <circle
              key={index}
              cx={25 + index * 67}
              cy={175 - value * 1.35}
              r="4.5"
              className="chart-point"
            />
          ))}
        </svg>
      </div>
      <div className="chart-x-labels">
        {chartLabels.map((label) => <span key={label}>{label}</span>)}
      </div>
    </section>
  )
}

function ActivityPanel() {
  return (
    <section className="glass-panel activity-panel">
      <div className="panel-heading compact-heading">
        <div>
          <span className="section-kicker">اتفاقات اخیر</span>
          <h2>آخرین فعالیت‌ها</h2>
        </div>
        <button className="text-button">مشاهده همه <ChevronLeft size={15} /></button>
      </div>

      <div className="activity-list">
        {activities.map((activity, index) => {
          const Icon = activity.icon
          return (
            <div className="activity-item" key={index}>
              <div className={`activity-icon ${activity.type}`}><Icon size={18} /></div>
              <div className="activity-copy">
                <strong>{activity.title}</strong>
                <span>{activity.detail}</span>
              </div>
              <div className="activity-meta">
                <strong className={activity.type === 'success' ? 'amount-success' : ''}>{activity.amount}</strong>
                <span><Clock3 size={12} /> {activity.time}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function RequestsPanel({ requests, onViewAll }) {
  return (
    <section className="glass-panel requests-panel">
      <div className="panel-heading compact-heading">
        <div>
          <span className="section-kicker">نیازمند توجه</span>
          <h2>درخواست‌های تعمیرات</h2>
        </div>
        <span className="count-pill">{requests.length} درخواست</span>
      </div>

      <div className="request-list">
        {requests.map((request) => (
          <article className="request-item" key={request.id}>
            <div className={`request-priority-dot ${request.color}`} />
            <div className="request-copy">
              <strong>{request.title}</strong>
              <span>{request.unit}</span>
              <div className="request-tags">
                <span className={`priority-tag ${request.color}`}>
                  {request.priority}
                </span>
                <span className="request-status">{request.status}</span>
              </div>
            </div>
            <button
              className="request-arrow icon-button"
              aria-label="مشاهده درخواست"
              onClick={onViewAll}
            >
              <ChevronLeft size={18} />
            </button>
          </article>
        ))}
      </div>

      <button className="outline-button" onClick={onViewAll}>
        مشاهده همه درخواست‌ها <ArrowUpLeft size={16} />
      </button>
    </section>
  )
}
function QuickActions() {
  const actions = [
    { title: 'ثبت پرداخت', icon: CircleDollarSign, color: 'violet' },
    { title: 'افزودن ساکن', icon: UserRound, color: 'blue' },
    { title: 'ارسال اطلاعیه', icon: Megaphone, color: 'orange' },
    { title: 'گزارش مالی', icon: FileBarChart, color: 'pink' },
  ]

  return (
    <section className="glass-panel quick-actions-panel">
      <div className="panel-heading compact-heading">
        <div>
          <span className="section-kicker">دسترسی سریع</span>
          <h2>کارهای پرکاربرد</h2>
        </div>
      </div>
      <div className="quick-actions">
        {actions.map((action) => {
          const Icon = action.icon
          return (
           <button
  className="quick-action"
  key={action.title}
  onClick={() => {
    const destinations = {
      'ثبت پرداخت': 'payments',
      'افزودن ساکن': 'residents',
      'ارسال اطلاعیه': 'announcements',
      'گزارش مالی': 'finance',
    }

    // فعلاً فقط صفحات موجود قابل دسترسی هستند.
    if (destinations[action.title]) {
      window.dispatchEvent(
        new CustomEvent('boomyar:navigate', {
          detail: destinations[action.title],
        })
      )
    }
  }}
>
              <span className={`quick-action-icon ${action.color}`}><Icon size={20} /></span>
              <span>{action.title}</span>
              <ArrowUpLeft size={15} className="quick-action-arrow" />
            </button>
          )
        })}
      </div>
    </section>
  )
}

function Dashboard({ requests, onNewRequest, onViewRequests }) {
  return (
    <>
      <WelcomeSection onNewRequest={onNewRequest} />

      <section className="stats-grid">
        {stats.map((item) => <StatCard key={item.title} item={item} />)}
      </section>

      <div className="dashboard-main-grid">
        <div className="dashboard-primary-column">
          <FinanceChart />
          <ActivityPanel />
        </div>

        <div className="dashboard-secondary-column">
          <RequestsPanel
            requests={requests}
            onViewAll={onViewRequests}
          />
          <QuickActions />

          <div className="insight-card">
            <div className="insight-icon"><ShieldCheck size={22} /></div>
            <div>
              <strong>همه‌چیز تحت کنترله!</strong>
              <p>وضعیت کلی ساختمان را مرتب بررسی کن تا هیچ موردی از قلم نیفتد.</p>
            </div>
            <Sparkles className="insight-sparkle" size={20} />
          </div>
        </div>
      </div>

      <footer className="dashboard-footer">
        <span>© ۱۴۰۵ بوم‌یار · مدیریت هوشمند ساختمان</span>
        <span><span className="online-dot" /> همه سرویس‌ها در دسترس هستند</span>
      </footer>
    </>
  )
}
function ComingSoon({ active }) {
  const current = menuGroups.flatMap((group) => group.items).find((item) => item.id === active)
  const Icon = current?.icon || Home

  return (
    <div className="coming-soon">
      <div className="coming-soon-icon"><Icon size={32} /></div>
      <span className="section-kicker">در حال آماده‌سازی</span>
      <h2>{current?.label || 'این بخش'}</h2>
      <p>این بخش در مراحل بعدی توسعه بوم‌یار تکمیل خواهد شد.</p>
      <span className="coming-soon-badge"><Activity size={14} /> به‌زودی</span>
    </div>
  )
}
function RequestModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    unit: '',
    description: '',
    priority: 'عادی',
  })

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.title.trim() || !form.unit.trim()) {
      return
    }

    onSubmit(form)
  }

  return (
    <div className="modal-backdrop-custom" onMouseDown={onClose}>
      <section
        className="request-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <span className="section-kicker">خدمات ساختمان</span>
            <h2 id="request-modal-title">ثبت درخواست تعمیرات</h2>
            <p>اطلاعات درخواست جدید رو وارد کن.</p>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="بستن">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="modal-field">
            عنوان درخواست
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="مثلاً خرابی آسانسور"
              required
            />
          </label>

          <label className="modal-field">
            واحد یا محل خرابی
            <input
              value={form.unit}
              onChange={(e) => setForm({ ...form, unit: e.target.value })}
              placeholder="مثلاً واحد ۱۲ یا پارکینگ"
              required
            />
          </label>

          <label className="modal-field">
            توضیحات
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="شرح مشکل رو بنویس..."
              rows={4}
            />
          </label>

          <label className="modal-field">
            اولویت درخواست
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option value="عادی">عادی</option>
              <option value="متوسط">متوسط</option>
              <option value="فوری">فوری</option>
            </select>
          </label>

          <div className="modal-actions">
            <button type="button" className="outline-button" onClick={onClose}>
              انصراف
            </button>
            <button type="submit" className="primary-button">
              <Plus size={17} /> ثبت درخواست
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
export default function App() {
  const [active, setActive] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showRequestModal, setShowRequestModal] = useState(false)

  const [requestsList, setRequestsList] = useState(
    requests.map((request, index) => ({ ...request, id: index + 1 }))
  )
const [searchQuery, setSearchQuery] = useState('')

const [notifications, setNotifications] = useState([
  {
    id: 1,
    title: 'درخواست تعمیرات جدید',
    description: 'واحد ۲۴ درخواست بررسی نشتی آب ثبت کرده است.',
    time: '۱۰ دقیقه پیش',
    icon: Wrench,
    color: 'orange',
    read: false,
  },
  {
    id: 2,
    title: 'پرداخت شارژ جدید',
    description: 'شارژ واحد ۱۲ با موفقیت ثبت شد.',
    time: '۳۰ دقیقه پیش',
    icon: CreditCard,
    color: 'green',
    read: false,
  },
  {
    id: 3,
    title: 'یادآوری مالی',
    description: '۸ واحد هنوز شارژ این ماه را پرداخت نکرده‌اند.',
    time: '۲ ساعت پیش',
    icon: Wallet,
    color: 'violet',
    read: true,
  },
])

const searchItems = [
  ...menuGroups.flatMap((group) =>
    group.items.map((item) => ({
      id: `menu-${item.id}`,
      title: item.label,
      description: group.title,
      icon: item.icon,
      page: item.id,
    }))
  ),

  ...requestsList.map((request) => ({
    id: `request-${request.id}`,
    title: request.title,
    description: `درخواست تعمیرات · ${request.unit}`,
    icon: Wrench,
    page: 'maintenance',
  })),
]

const searchResults = searchQuery.trim()
  ? searchItems.filter((item) =>
      `${item.title} ${item.description}`
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase())
    ).slice(0, 7)
  : []

const handleSelectSearchResult = (result) => {
  setActive(result.page)
  setSearchQuery('')
  setSidebarOpen(false)
}

const handleMarkNotificationRead = (id) => {
  setNotifications((previous) =>
    previous.map((item) =>
      item.id === id ? { ...item, read: true } : item
    )
  )
}

const handleMarkAllNotificationsRead = () => {
  setNotifications((previous) =>
    previous.map((item) => ({ ...item, read: true }))
  )
}
  const handleCreateRequest = (form) => {
    const colorByPriority = {
      فوری: 'danger',
      متوسط: 'warning',
      عادی: 'success',
    }

    const newRequest = {
      id: Date.now(),
      title: form.title.trim(),
      unit: form.unit.trim(),
      description: form.description.trim(),
      priority: form.priority,
      status: 'در انتظار بررسی',
      color: colorByPriority[form.priority],
    }

    setRequestsList((previous) => [newRequest, ...previous])
    setShowRequestModal(false)
    setActive('maintenance')
    useEffect(() => {
  const handleNavigation = (event) => {
    setActive(event.detail)
  }

  window.addEventListener('boomyar:navigate', handleNavigation)

  return () => {
    window.removeEventListener('boomyar:navigate', handleNavigation)
  }
}, [])
  }
   return (
    <div className="app-shell">
      <Sidebar
        active={active}
        setActive={setActive}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-content">
        <Topbar
          onMenu={() => setSidebarOpen(true)}
          notifications={notifications}
          onMarkAllRead={handleMarkAllNotificationsRead}
          onMarkRead={handleMarkNotificationRead}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchResults={searchResults}
          onSelectResult={handleSelectSearchResult}
        />

        <div className="page-content">
          {active === 'dashboard' ? (
            <Dashboard
              requests={requestsList}
              onNewRequest={() => setShowRequestModal(true)}
              onViewRequests={() => setActive('maintenance')}
            />
          ) : active === 'finance' ? (
            <FinancePage />
          ) : active === 'residents' ? (
            <ResidentsPage />
          ) : active === 'maintenance' ? (
            <section className="glass-panel">
              <div className="panel-heading">
                <div>
                  <span className="section-kicker">خدمات ساختمان</span>
                  <h2>درخواست‌های تعمیرات</h2>
                  <p>مدیریت و پیگیری درخواست‌های ثبت‌شده ساختمان</p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setShowRequestModal(true)}
                >
                  <Plus size={18} />
                  ثبت درخواست جدید
                </button>
              </div>

              <div className="request-list">
                {requestsList.length > 0 ? (
                  requestsList.map((request) => (
                    <article className="request-item" key={request.id}>
                      <div
                        className={`request-priority-dot ${request.color}`}
                      />

                      <div className="request-copy">
                        <strong>{request.title}</strong>
                        <span>{request.unit}</span>

                        <div className="request-tags">
                          <span className={`priority-tag ${request.color}`}>
                            {request.priority}
                          </span>
                          <span className="request-status">
                            {request.status}
                          </span>
                        </div>

                        {request.description && (
                          <p>{request.description}</p>
                        )}
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="dropdown-empty">
                    هنوز درخواستی ثبت نشده است.
                  </div>
                )}
              </div>
            </section>
          ) : (
            <ComingSoon active={active} />
          )}
        </div>
      </main>

      {showRequestModal && (
        <RequestModal
          onClose={() => setShowRequestModal(false)}
          onSubmit={handleCreateRequest}
        />
      )}
    </div>
  )
}