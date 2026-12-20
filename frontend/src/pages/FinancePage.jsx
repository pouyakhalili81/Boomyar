
import { useMemo, useState } from 'react'
import {
  Wallet, TrendingUp, TrendingDown, Receipt, Plus,
  Search, ArrowDownRight, ArrowUpLeft, CalendarDays,
  CreditCard, X, CheckCircle2, Clock3, Filter,
  ChevronDown, Building2, CircleDollarSign, FileText
} from 'lucide-react'
import './FinancePage.css'

const initialTransactions = [
  {
    id: 1,
    title: 'دریافت شارژ واحد ۱۲',
    category: 'شارژ ماهانه',
    unit: 'واحد ۱۲',
    amount: 2500000,
    type: 'income',
    date: '2026-12-20',
    status: 'تأیید شده',
  },
  {
    id: 2,
    title: 'هزینه سرویس آسانسور',
    category: 'تعمیر و نگهداری',
    unit: 'مشاعات',
    amount: 3800000,
    type: 'expense',
    date: '2026-12-19',
    status: 'تأیید شده',
  },
  {
    id: 3,
    title: 'دریافت شارژ واحد ۸',
    category: 'شارژ ماهانه',
    unit: 'واحد ۸',
    amount: 2500000,
    type: 'income',
    date: '2026-12-18',
    status: 'تأیید شده',
  },
  {
    id: 4,
    title: 'خرید لوازم نظافت',
    category: 'نظافت',
    unit: 'مشاعات',
    amount: 950000,
    type: 'expense',
    date: '2026-12-17',
    status: 'تأیید شده',
  },
  {
    id: 5,
    title: 'دریافت شارژ واحد ۲۱',
    category: 'شارژ ماهانه',
    unit: 'واحد ۲۱',
    amount: 2500000,
    type: 'income',
    date: '2026-12-15',
    status: 'تأیید شده',
  },
  {
    id: 6,
    title: 'هزینه قبض برق مشاعات',
    category: 'قبوض',
    unit: 'مشاعات',
    amount: 1250000,
    type: 'expense',
    date: '2026-12-12',
    status: 'تأیید شده',
  },
]

const debtors = [
  { id: 1, unit: 'واحد ۴', resident: 'علی محمدی', amount: 5000000, months: 2 },
  { id: 2, unit: 'واحد ۹', resident: 'مریم احمدی', amount: 2500000, months: 1 },
  { id: 3, unit: 'واحد ۱۷', resident: 'رضا کریمی', amount: 7500000, months: 3 },
  { id: 4, unit: 'واحد ۲۸', resident: 'سارا رضایی', amount: 2500000, months: 1 },
]

const monthlyData = [
  { month: 'تیر', income: 62, expense: 28 },
  { month: 'مرداد', income: 75, expense: 35 },
  { month: 'شهریور', income: 68, expense: 31 },
  { month: 'مهر', income: 88, expense: 42 },
  { month: 'آبان', income: 79, expense: 38 },
  { month: 'آذر', income: 96, expense: 46 },
]

const formatMoney = (value) => Number(value || 0).toLocaleString('fa-IR')
const formatDate = (value) =>
  new Intl.DateTimeFormat('fa-IR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${value}T12:00:00`))

function FinanceStat({ title, value, description, icon: Icon, color, trend }) {
  return (
    <article className={`finance-stat finance-stat-${color}`}>
      <div className="finance-stat-top">
        <span className="finance-stat-icon"><Icon size={21} /></span>
        {trend && <span className={`finance-stat-trend ${trend.positive ? 'up' : 'down'}`}>
          {trend.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {trend.label}
        </span>}
      </div>
      <span className="finance-stat-title">{title}</span>
      <strong className="finance-stat-value">{formatMoney(value)}</strong>
      <div className="finance-stat-bottom">
        <span>تومان</span>
        <small>{description}</small>
      </div>
    </article>
  )
}

function FinanceChart() {
  const maxValue = 100

  return (
    <section className="glass-panel finance-chart-panel">
      <div className="panel-heading">
        <div>
          <span className="section-kicker">تحلیل عملکرد مالی</span>
          <h2>درآمد و هزینه ساختمان</h2>
          <p>مقایسه روند مالی شش ماه اخیر</p>
        </div>
        <span className="finance-chart-period"><CalendarDays size={15} /> شش ماه اخیر</span>
      </div>

      <div className="finance-chart-legend">
        <span><i className="legend-income" /> درآمد</span>
        <span><i className="legend-expense" /> هزینه</span>
      </div>

      <div className="finance-bars">
        {monthlyData.map((item) => (
          <div className="finance-bar-group" key={item.month}>
            <div className="finance-bar-pair">
              <div className="finance-bar-column">
                <span className="finance-bar-tooltip">{item.income} میلیون</span>
                <div
                  className="finance-bar income"
                  style={{ height: `${(item.income / maxValue) * 100}%` }}
                />
              </div>
              <div className="finance-bar-column">
                <span className="finance-bar-tooltip">{item.expense} میلیون</span>
                <div
                  className="finance-bar expense"
                  style={{ height: `${(item.expense / maxValue) * 100}%` }}
                />
              </div>
            </div>
            <span className="finance-bar-label">{item.month}</span>
          </div>
        ))}
      </div>

      <div className="finance-chart-scale">
        <span>۱۰۰ میلیون</span>
        <span>۷۵ میلیون</span>
        <span>۵۰ میلیون</span>
        <span>۲۵ میلیون</span>
        <span>۰</span>
      </div>
    </section>
  )
}

function TransactionModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    category: 'شارژ ماهانه',
    type: 'income',
    amount: '',
    unit: '',
    date: new Date().toISOString().slice(0, 10),
  })

  const update = (key, value) =>
    setForm((previous) => ({ ...previous, [key]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0) return
    onSubmit(form)
  }

  return (
    <div className="finance-modal-backdrop" onMouseDown={onClose}>
      <section
        className="finance-modal"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="finance-modal-title"
      >
        <div className="finance-modal-header">
          <div>
            <span className="section-kicker">مدیریت تراکنش‌ها</span>
            <h2 id="finance-modal-title">ثبت تراکنش جدید</h2>
            <p>اطلاعات مالی موردنظر را وارد کن.</p>
          </div>
          <button type="button" className="finance-close-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="finance-type-switch">
            <button
              type="button"
              className={form.type === 'income' ? 'active income' : ''}
              onClick={() => update('type', 'income')}
            >
              <TrendingUp size={17} /> ثبت درآمد
            </button>
            <button
              type="button"
              className={form.type === 'expense' ? 'active expense' : ''}
              onClick={() => update('type', 'expense')}
            >
              <TrendingDown size={17} /> ثبت هزینه
            </button>
          </div>

          <label className="finance-field">
            <span>عنوان تراکنش</span>
            <input
              value={form.title}
              onChange={(event) => update('title', event.target.value)}
              placeholder="مثلاً دریافت شارژ واحد ۱۲"
              required
            />
          </label>

          <div className="finance-form-grid">
            <label className="finance-field">
              <span>مبلغ (تومان)</span>
              <input
                type="number"
                min="1"
                value={form.amount}
                onChange={(event) => update('amount', event.target.value)}
                placeholder="مبلغ را وارد کن"
                required
              />
            </label>

            <label className="finance-field">
              <span>دسته‌بندی</span>
              <select
                value={form.category}
                onChange={(event) => update('category', event.target.value)}
              >
                <option>شارژ ماهانه</option>
                <option>تعمیر و نگهداری</option>
                <option>نظافت</option>
                <option>قبوض</option>
                <option>سایر درآمدها</option>
                <option>سایر هزینه‌ها</option>
              </select>
            </label>
          </div>

          <div className="finance-form-grid">
            <label className="finance-field">
              <span>واحد / محل مربوطه</span>
              <input
                value={form.unit}
                onChange={(event) => update('unit', event.target.value)}
                placeholder="مثلاً واحد ۱۲ یا مشاعات"
              />
            </label>

            <label className="finance-field">
              <span>تاریخ تراکنش</span>
              <input
                type="date"
                value={form.date}
                onChange={(event) => update('date', event.target.value)}
                required
              />
            </label>
          </div>

          <div className="finance-modal-actions">
            <button type="button" className="finance-cancel-button" onClick={onClose}>
              انصراف
            </button>
            <button type="submit" className="primary-button">
              <Plus size={17} /> ثبت تراکنش
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default function FinancePage() {
    const [transactions, setTransactions] = useState(initialTransactions)
    const [showModal, setShowModal] = useState(false)
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('all')

  const totals = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === 'income')
      .reduce((sum, item) => sum + item.amount, 0)

    const expense = transactions
      .filter((item) => item.type === 'expense')
      .reduce((sum, item) => sum + item.amount, 0)

    return { income, expense, balance: 128500000 + income - expense }
  }, [transactions])

  const filteredTransactions = transactions.filter((item) => {
    const matchesType = filter === 'all' || item.type === filter
    const matchesSearch = `${item.title} ${item.category} ${item.unit}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())

    return matchesType && matchesSearch
  })

  const handleCreateTransaction = (form) => {
    const newTransaction = {
      id: Date.now(),
      title: form.title.trim(),
      category: form.category,
      unit: form.unit.trim() || 'ثبت نشده',
      amount: Number(form.amount),
      type: form.type,
      date: form.date,
      status: 'تأیید شده',
    }

    setTransactions((previous) => [newTransaction, ...previous])
    setShowModal(false)
  }

  return (
    <div className="finance-page">
      <section className="finance-welcome">
        <div>
          <div className="eyebrow"><CircleDollarSign size={16} /> مدیریت هوشمند منابع مالی</div>
          <h1>مدیریت مالی ساختمان</h1>
          <p>درآمدها، هزینه‌ها و وضعیت شارژ واحدها را یک‌جا مدیریت کن.</p>
        </div>
        <button className="primary-button" onClick={() => setShowModal(true)}>
          <Plus size={19} /> ثبت تراکنش جدید
        </button>
      </section>

      <section className="finance-stats-grid">
        <FinanceStat
          title="موجودی صندوق"
          value={totals.balance}
          description="موجودی فعلی ساختمان"
          icon={Wallet}
          color="purple"
          trend={{ label: 'وضعیت صندوق', positive: true }}
        />
        <FinanceStat
          title="مجموع درآمد ثبت‌شده"
          value={totals.income}
          description="درآمد تراکنش‌های این صفحه"
          icon={TrendingUp}
          color="green"
          trend={{ label: 'درآمد', positive: true }}
        />
        <FinanceStat
          title="مجموع هزینه ثبت‌شده"
          value={totals.expense}
          description="هزینه تراکنش‌های این صفحه"
          icon={TrendingDown}
          color="orange"
        />
        <FinanceStat
          title="بدهی شارژ واحدها"
          value={17500000}
          description="مجموع بدهی چهار واحد"
          icon={Receipt}
          color="pink"
          trend={{ label: '۴ واحد بدهکار', positive: false }}
        />
      </section>

      <div className="finance-main-grid">
        <div className="finance-primary-column">
          <FinanceChart />

          <section className="glass-panel finance-transactions-panel">
            <div className="panel-heading">
              <div>
                <span className="section-kicker">گردش حساب</span>
                <h2>آخرین تراکنش‌ها</h2>
                <p>فهرست دریافت‌ها و پرداخت‌های ساختمان</p>
              </div>
              <span className="finance-record-count">
                {formatMoney(filteredTransactions.length)} تراکنش
              </span>
            </div>

            <div className="finance-table-tools">
              <label className="finance-search">
                <Search size={17} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="جستجوی تراکنش..."
                />
              </label>

              <label className="finance-filter">
                <Filter size={15} />
                <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                  <option value="all">همه تراکنش‌ها</option>
                  <option value="income">درآمدها</option>
                  <option value="expense">هزینه‌ها</option>
                </select>
                <ChevronDown size={14} />
              </label>
            </div>

            <div className="finance-table-wrap">
              <table className="finance-table">
                <thead>
                  <tr>
                    <th>شرح تراکنش</th>
                    <th>دسته‌بندی</th>
                    <th>تاریخ</th>
                    <th>مبلغ</th>
                    <th>وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="finance-transaction-title">
                          <span className={`finance-transaction-icon ${item.type}`}>
                            {item.type === 'income'
                              ? <ArrowDownRight size={17} />
                              : <ArrowUpLeft size={17} />}
                          </span>
                          <div>
                            <strong>{item.title}</strong>
                            <small>{item.unit}</small>
                          </div>
                        </div>
                      </td>
                      <td><span className="finance-category">{item.category}</span></td>
                      <td className="finance-date">{formatDate(item.date)}</td>
                      <td>
                        <strong className={`finance-amount ${item.type}`}>
                          {item.type === 'income' ? '+' : '−'}{formatMoney(item.amount)}
                          <small> تومان</small>
                        </strong>
                      </td>
                      <td>
                        <span className="finance-status">
                          <CheckCircle2 size={13} /> {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredTransactions.length === 0 && (
                <div className="finance-empty">
                  <FileText size={25} />
                  <strong>تراکنشی پیدا نشد</strong>
                  <span>عبارت جستجو یا فیلتر را تغییر بده.</span>
                </div>
              )}
            </div>
          </section>
        </div>

        <aside className="finance-secondary-column">
          <section className="glass-panel finance-debt-panel">
            <div className="panel-heading compact-heading">
              <div>
                <span className="section-kicker">پیگیری مطالبات</span>
                <h2>واحدهای بدهکار</h2>
              </div>
              <span className="finance-debt-count">{formatMoney(debtors.length)} واحد</span>
            </div>

            <div className="finance-debt-total">
              <span>مجموع بدهی این واحدها</span>
              <strong>{formatMoney(debtors.reduce((sum, item) => sum + item.amount, 0))}</strong>
              <small>تومان</small>
            </div>

            <div className="finance-debtor-list">
              {debtors.map((item) => (
                <div className="finance-debtor" key={item.id}>
                  <div className="finance-debtor-avatar"><Building2 size={17} /></div>
                  <div className="finance-debtor-info">
                    <strong>{item.unit}</strong>
                    <span>{item.resident} · {formatMoney(item.months)} ماه</span>
                  </div>
                  <strong className="finance-debtor-amount">{formatMoney(item.amount)}</strong>
                </div>
              ))}
            </div>

            <button className="finance-reminder-button" disabled>
              <Clock3 size={16} /> یادآوری پرداخت بدهی
            </button>
          </section>

          <section className="glass-panel finance-quick-panel">
            <div className="panel-heading compact-heading">
              <div>
                <span className="section-kicker">دسترسی سریع</span>
                <h2>عملیات مالی</h2>
              </div>
            </div>
            <button className="finance-quick-action" onClick={() => setShowModal(true)}>
              <span className="quick-icon income"><TrendingUp size={18} /></span>
              <span><strong>ثبت درآمد جدید</strong><small>ثبت شارژ یا سایر دریافتی‌ها</small></span>
              <ArrowDownRight size={17} />
            </button>
            <button className="finance-quick-action" onClick={() => setShowModal(true)}>
              <span className="quick-icon expense"><CreditCard size={18} /></span>
              <span><strong>ثبت هزینه جدید</strong><small>ثبت پرداخت‌ها و مخارج ساختمان</small></span>
              <ArrowDownRight size={17} />
            </button>
          </section>
        </aside>
      </div>

      {showModal && (
        <TransactionModal
          onClose={() => setShowModal(false)}
          onSubmit={handleCreateTransaction}
        />
      )}
    </div>
  )
}
