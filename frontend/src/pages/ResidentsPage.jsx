
import { useMemo, useState } from 'react'
import {
  Search, Plus, Building2, Home, Users,
  Pencil, Eye, Phone, X, UserPlus,
  ChevronDown, DoorOpen, Filter,
} from 'lucide-react'
import './ResidentsPage.css'

const initialUnits = [
  {
    id: 1,
    number: '۱۰۱',
    block: 'بلوک A',
    floor: 'اول',
    area: 125,
    bedrooms: 3,
    status: 'owner',
    active: true,
    members: [
      { id: 1, name: 'محمد رضایی', phone: '09121234567', relationship: 'owner', primary: true },
      { id: 2, name: 'سارا رضایی', phone: '09121112233', relationship: 'family', primary: false },
    ],
  },
  {
    id: 2,
    number: '۱۰۲',
    block: 'بلوک A',
    floor: 'اول',
    area: 95,
    bedrooms: 2,
    status: 'tenant',
    active: true,
    members: [
      { id: 3, name: 'علی محمدی', phone: '09123334455', relationship: 'tenant', primary: true },
    ],
  },
  {
    id: 3,
    number: '۲۰۱',
    block: 'بلوک A',
    floor: 'دوم',
    area: 140,
    bedrooms: 3,
    status: 'owner',
    active: true,
    members: [
      { id: 4, name: 'رضا احمدی', phone: '09125556677', relationship: 'owner', primary: true },
    ],
  },
  {
    id: 4,
    number: '۲۰۲',
    block: 'بلوک A',
    floor: 'دوم',
    area: 80,
    bedrooms: 2,
    status: 'vacant',
    active: true,
    members: [],
  },
  {
    id: 5,
    number: '۱۰۱',
    block: 'بلوک B',
    floor: 'اول',
    area: 110,
    bedrooms: 2,
    status: 'tenant',
    active: true,
    members: [
      { id: 5, name: 'امیر کریمی', phone: '09127778899', relationship: 'tenant', primary: true },
    ],
  },
  {
    id: 6,
    number: '۱۰۲',
    block: 'بلوک B',
    floor: 'اول',
    area: 130,
    bedrooms: 3,
    status: 'vacant',
    active: true,
    members: [],
  },
]

const statusLabels = {
  owner: 'ساکن مالک',
  tenant: 'مستأجرنشین',
  vacant: 'خالی',
}

const relationshipLabels = {
  owner: 'مالک',
  tenant: 'مستأجر',
  resident: 'ساکن',
  family: 'عضو خانواده',
}

const formatNumber = value =>
  Number(value || 0).toLocaleString('fa-IR')

function UnitModal({ unit, onClose, onSave }) {
  const [form, setForm] = useState(unit || {
    number: '',
    block: 'بلوک A',
    floor: 'اول',
    area: '',
    bedrooms: 2,
    status: 'vacant',
  })

  const update = (key, value) => {
    setForm(previous => ({ ...previous, [key]: value }))
  }

  const submit = event => {
    event.preventDefault()

    onSave({
      ...form,
      area: Number(form.area),
      bedrooms: Number(form.bedrooms),
    })
  }

  return (
    <div className="res-modal-backdrop" onMouseDown={onClose}>
      <section
        className="res-modal"
        onMouseDown={event => event.stopPropagation()}
      >
        <div className="res-modal-heading">
          <div>
            <span className="section-kicker">مدیریت واحدها</span>
            <h2>{unit ? 'ویرایش واحد' : 'افزودن واحد جدید'}</h2>
            <p>مشخصات واحد رو وارد کن.</p>
          </div>

          <button type="button" className="res-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="res-form-grid">
            <label>
              شماره واحد
              <input
                required
                value={form.number}
                onChange={event => update('number', event.target.value)}
                placeholder="مثلاً ۱۰۳"
              />
            </label>

            <label>
              بلوک
              <select
                value={form.block}
                onChange={event => update('block', event.target.value)}
              >
                <option>بلوک A</option>
                <option>بلوک B</option>
                <option>بلوک C</option>
              </select>
            </label>

            <label>
              طبقه
              <select
                value={form.floor}
                onChange={event => update('floor', event.target.value)}
              >
                <option>همکف</option>
                <option>اول</option>
                <option>دوم</option>
                <option>سوم</option>
                <option>چهارم</option>
                <option>پنجم</option>
              </select>
            </label>

            <label>
              متراژ (متر مربع)
              <input
                required
                type="number"
                min="1"
                value={form.area}
                onChange={event => update('area', event.target.value)}
              />
            </label>

            <label>
              تعداد اتاق خواب
              <input
                type="number"
                min="0"
                value={form.bedrooms}
                onChange={event => update('bedrooms', event.target.value)}
              />
            </label>

            <label>
              وضعیت سکونت
              <select
                value={form.status}
                onChange={event => update('status', event.target.value)}
              >
                <option value="vacant">خالی</option>
                <option value="owner">ساکن مالک</option>
                <option value="tenant">مستأجرنشین</option>
              </select>
            </label>
          </div>

          <div className="res-modal-actions">
            <button
              type="button"
              className="res-secondary-button"
              onClick={onClose}
            >
              انصراف
            </button>

            <button type="submit" className="primary-button">
              {unit ? 'ذخیره تغییرات' : 'ثبت واحد'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

function MemberModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    relationship: 'resident',
    primary: false,
  })

  const update = (key, value) => {
    setForm(previous => ({ ...previous, [key]: value }))
  }

  const submit = event => {
    event.preventDefault()
    onSave(form)
  }

  return (
    <div className="res-modal-backdrop" onMouseDown={onClose}>
      <section
        className="res-modal"
        onMouseDown={event => event.stopPropagation()}
      >
        <div className="res-modal-heading">
          <div>
            <span className="section-kicker">اعضای واحد</span>
            <h2>افزودن عضو جدید</h2>
            <p>اطلاعات شخص رو وارد کن.</p>
          </div>

          <button type="button" className="res-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="res-form-grid">
            <label>
              نام و نام خانوادگی
              <input
                required
                value={form.name}
                onChange={event => update('name', event.target.value)}
                placeholder="نام کامل"
              />
            </label>

            <label>
              شماره موبایل
              <input
                required
                type="tel"
                value={form.phone}
                onChange={event => update('phone', event.target.value)}
                placeholder="09xxxxxxxxx"
              />
            </label>

            <label>
              نوع ارتباط
              <select
                value={form.relationship}
                onChange={event => update('relationship', event.target.value)}
              >
                <option value="owner">مالک</option>
                <option value="tenant">مستأجر</option>
                <option value="resident">ساکن</option>
                <option value="family">عضو خانواده</option>
              </select>
            </label>

            <label className="res-checkbox-label">
              <input
                type="checkbox"
                checked={form.primary}
                onChange={event => update('primary', event.target.checked)}
              />
              شخص اصلی واحد
            </label>
          </div>

          <div className="res-modal-actions">
            <button
              type="button"
              className="res-secondary-button"
              onClick={onClose}
            >
              انصراف
            </button>

            <button type="submit" className="primary-button">
              افزودن عضو
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default function ResidentsPage() {
  const [units, setUnits] = useState(initialUnits)
  const [query, setQuery] = useState('')
  const [blockFilter, setBlockFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedUnit, setSelectedUnit] = useState(null)
  const [editingUnit, setEditingUnit] = useState(null)
  const [showUnitModal, setShowUnitModal] = useState(false)
  const [showMemberModal, setShowMemberModal] = useState(false)

  const stats = useMemo(() => ({
    total: units.length,
    owner: units.filter(unit => unit.status === 'owner').length,
    tenant: units.filter(unit => unit.status === 'tenant').length,
    vacant: units.filter(unit => unit.status === 'vacant').length,
  }), [units])

  const filteredUnits = units.filter(unit => {
    const text = [
      unit.number,
      unit.block,
      unit.floor,
      unit.members.map(member => member.name).join(' '),
    ].join(' ')

    return (
      text.toLowerCase().includes(query.toLowerCase()) &&
      (blockFilter === 'all' || unit.block === blockFilter) &&
      (statusFilter === 'all' || unit.status === statusFilter)
    )
  })

  const saveUnit = form => {
    if (editingUnit) {
      setUnits(previous =>
        previous.map(unit =>
          unit.id === editingUnit.id
            ? { ...unit, ...form }
            : unit
        )
      )
    } else {
      setUnits(previous => [
        ...previous,
        {
          ...form,
          id: Date.now(),
          active: true,
          members: [],
        },
      ])
    }

    setShowUnitModal(false)
    setEditingUnit(null)
  }

  const addMember = form => {
    const newMember = {
      ...form,
      id: Date.now(),
    }

    setUnits(previous =>
      previous.map(unit =>
        unit.id === selectedUnit.id
          ? { ...unit, members: [...unit.members, newMember] }
          : unit
      )
    )

    setShowMemberModal(false)
  }

  const openEdit = unit => {
    setEditingUnit(unit)
    setShowUnitModal(true)
  }

  const selected = units.find(unit => unit.id === selectedUnit?.id)

  return (
    <div className="residents-page">
      <div className="residents-heading">
        <div>
          <span className="section-kicker">مدیریت ساختمان</span>
          <h1>واحدها و ساکنین</h1>
          <p>مدیریت اطلاعات واحدها و اعضای ساختمان در یک نگاه</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setEditingUnit(null)
            setShowUnitModal(true)
          }}
        >
          <Plus size={18} />
          افزودن واحد
        </button>
      </div>

      <div className="residents-stats">
        {[
          { label: 'کل واحدها', value: stats.total, icon: Building2, color: 'blue' },
          { label: 'ساکن مالک', value: stats.owner, icon: Home, color: 'violet' },
          { label: 'مستأجرنشین', value: stats.tenant, icon: Users, color: 'orange' },
          { label: 'واحد خالی', value: stats.vacant, icon: DoorOpen, color: 'green' },
        ].map(item => {
          const Icon = item.icon

          return (
            <article className="res-stat-card" key={item.label}>
              <span className={`res-stat-icon ${item.color}`}>
                <Icon size={21} />
              </span>

              <div>
                <span>{item.label}</span>
                <strong>{formatNumber(item.value)}</strong>
              </div>
            </article>
          )
        })}
      </div>

      <section className="glass-panel residents-list-panel">
        <div className="residents-list-heading">
          <div>
            <h2>فهرست واحدها</h2>
            <p>{formatNumber(filteredUnits.length)} واحد مطابق فیلترها</p>
          </div>

          <span className="res-list-icon">
            <Building2 size={20} />
          </span>
        </div>

        <div className="residents-toolbar">
          <label className="res-search">
            <Search size={18} />
            <input
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="جست‌وجوی شماره واحد یا نام ساکن..."
            />
          </label>

          <label className="res-filter">
            <Filter size={16} />
            <select
              value={blockFilter}
              onChange={event => setBlockFilter(event.target.value)}
            >
              <option value="all">همه بلوک‌ها</option>
              <option value="بلوک A">بلوک A</option>
              <option value="بلوک B">بلوک B</option>
              <option value="بلوک C">بلوک C</option>
            </select>
            <ChevronDown size={15} />
          </label>

          <label className="res-filter">
            <select
              value={statusFilter}
              onChange={event => setStatusFilter(event.target.value)}
            >
              <option value="all">همه وضعیت‌ها</option>
              <option value="owner">ساکن مالک</option>
              <option value="tenant">مستأجرنشین</option>
              <option value="vacant">خالی</option>
            </select>
            <ChevronDown size={15} />
          </label>
        </div>

        <div className="residents-table-wrap">
          <table className="residents-table">
            <thead>
              <tr>
                <th>واحد</th>
                <th>بلوک و طبقه</th>
                <th>متراژ</th>
                <th>اتاق خواب</th>
                <th>اعضای واحد</th>
                <th>وضعیت سکونت</th>
                <th>عملیات</th>
              </tr>
            </thead>

            <tbody>
              {filteredUnits.map(unit => (
                <tr key={unit.id}>
                  <td>
                    <strong className="res-unit-number">
                      {unit.number}
                    </strong>
                  </td>

                  <td>
                    <strong>{unit.block}</strong>
                    <small>{unit.floor}</small>
                  </td>

                  <td>{formatNumber(unit.area)} متر</td>
                  <td>{formatNumber(unit.bedrooms)}</td>

                  <td>
                    <div className="res-member-summary">
                      <Users size={15} />
                      {formatNumber(unit.members.length)} نفر
                    </div>

                    <small>
                      {unit.members.find(member => member.primary)?.name || 'بدون شخص اصلی'}
                    </small>
                  </td>

                  <td>
                    <span className={`res-status ${unit.status}`}>
                      {statusLabels[unit.status]}
                    </span>
                  </td>

                  <td>
                    <div className="res-row-actions">
                      <button
                        type="button"
                        title="مشاهده"
                        onClick={() => setSelectedUnit(unit)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        type="button"
                        title="ویرایش"
                        onClick={() => openEdit(unit)}
                      >
                        <Pencil size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredUnits.length === 0 && (
            <div className="res-empty">
              <Search size={27} />
              <strong>واحدی پیدا نشد</strong>
              <span>عبارت جست‌وجو یا فیلترها رو تغییر بده.</span>
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div
          className="res-modal-backdrop"
          onMouseDown={() => setSelectedUnit(null)}
        >
          <section
            className="res-modal res-details-modal"
            onMouseDown={event => event.stopPropagation()}
          >
            <div className="res-modal-heading">
              <div>
                <span className="section-kicker">جزئیات واحد</span>
                <h2>واحد {selected.number}</h2>
                <p>{selected.block} · طبقه {selected.floor}</p>
              </div>

              <button
                type="button"
                className="res-close"
                onClick={() => setSelectedUnit(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="res-unit-details">
              <div>
                <span>متراژ</span>
                <strong>{formatNumber(selected.area)} متر مربع</strong>
              </div>

              <div>
                <span>اتاق خواب</span>
                <strong>{formatNumber(selected.bedrooms)}</strong>
              </div>

              <div>
                <span>وضعیت</span>
                <strong>{statusLabels[selected.status]}</strong>
              </div>
            </div>

            <div className="res-members-heading">
              <h3>اعضای واحد</h3>

              <button
                className="res-add-member"
                onClick={() => setShowMemberModal(true)}
              >
                <UserPlus size={16} />
                افزودن عضو
              </button>
            </div>

            {selected.members.length ? (
              selected.members.map(member => (
                <div className="res-member-row" key={member.id}>
                  <div className="res-member-avatar">
                    {member.name.slice(0, 1)}
                  </div>

                  <div className="res-member-info">
                    <strong>{member.name}</strong>
                    <span>
                      {relationshipLabels[member.relationship]}
                      {member.primary ? ' · شخص اصلی' : ''}
                    </span>
                  </div>

                  <a href={`tel:${member.phone}`} title="تماس با ساکن">
                    <Phone size={17} />
                  </a>
                </div>
              ))
            ) : (
              <div className="res-empty compact">
                <Users size={24} />
                <strong>هنوز عضوی ثبت نشده</strong>
              </div>
            )}
          </section>
        </div>
      )}

      {showUnitModal && (
        <UnitModal
          unit={editingUnit}
          onClose={() => {
            setShowUnitModal(false)
            setEditingUnit(null)
          }}
          onSave={saveUnit}
        />
      )}

      {showMemberModal && selected && (
        <MemberModal
          onClose={() => setShowMemberModal(false)}
          onSave={addMember}
        />
      )}
    </div>
  )
}
