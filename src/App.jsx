import './App.css'
import { useMemo, useState } from 'react'

import appLogoBlack from './assets/LOGO PLANO FOCAL BYN_Mesa de trabajo 1 (1).png'
import landingBg from './assets/Dashboard2.png'
import mockupPhone from './assets/Mockup.png'

import partner6 from './assets/6.svg'
import partner7 from './assets/7.svg'
import partner8 from './assets/8.svg'
import partner9 from './assets/9.svg'
import partner10 from './assets/10.svg'

import constanzaPhoto from './assets/Constanza.png'
import barbaraPhoto from './assets/Bárbara.png'
import diegoPhoto from './assets/Diego.png'
import cristobalPhoto from './assets/Cristóbal.png'
import marcoPhoto from './assets/Marco.png'

const USERS = [
  { username: 'constanza', password: 'Puntofocal3', role: 'user', displayName: 'Constanza' },
  { username: 'bárbara', password: 'Puntofocal2', role: 'user', displayName: 'Bárbara' },
  { username: 'barbara', password: 'Puntofocal2', role: 'user', displayName: 'Bárbara' },
  { username: 'diego', password: 'Puntofocal1', role: 'admin', displayName: 'Diego' },
]

const INITIAL_CLIENTS = [
  { id: 1, name: 'Rápido Pizza', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 2, name: 'Todo Empanadas', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 3, name: 'Emeterio Reestaurant', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 4, name: 'donde Martín Restaurant', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 5, name: 'Encantos del Inca', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 6, name: 'Los Delfines Restaurant', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 7, name: 'Calipso Restaurant', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 8, name: 'Perla del Pacífico', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 9, name: 'Bahía Luz', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 10, name: 'Barrio La Boca', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 11, name: 'Xalad', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 12, name: 'Camillee', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 13, name: 'Concónchile.cl', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
  { id: 14, name: 'El Campito', address: '', contact: '', manager: '', role: '', instagramUser: '', instagramPassword: '', scheduleMode: '2months' },
]

const TEAM_MEMBERS = [
  { id: 'constanza', name: 'Constanza', role: 'Community Manager', photo: constanzaPhoto },
  { id: 'barbara', name: 'Bárbara', role: 'Coordinador', photo: barbaraPhoto },
  { id: 'diego', name: 'Diego', role: 'Vidógrafo', photo: diegoPhoto },
  { id: 'cristobal', name: 'Cristóbal', role: 'Fotógrafo', photo: cristobalPhoto },
  { id: 'marco', name: 'Marco', role: 'Ingeniero Informático', photo: marcoPhoto },
]

const LANDING_PARTNERS = [
  { name: 'Partner 6', src: partner6 },
  { name: 'Partner 7', src: partner7 },
  { name: 'Partner 8', src: partner8 },
  { name: 'Partner 9', src: partner9 },
  { name: 'Partner 10', src: partner10 },
]

const SECTIONS = [
  { key: 'home', label: 'Vista general' },
  { key: 'content', label: 'Contenido' },
  { key: 'calendar', label: 'Calendario' },
  { key: 'clients', label: 'Clientes' },
  { key: 'team', label: 'Equipo' },
  { key: 'reports', label: 'Reportes' },
]

const STATUS_OPTIONS = ['Pendiente', 'En proceso', 'Aprobado', 'Publicado', 'Finalizado']
const TYPE_OPTIONS = ['Story', 'Reel', 'Publicación', 'Carrusel', 'Feed', 'Campaña']
const WEEK_DAYS = ['Lun.', 'Mar.', 'Mié.', 'Jue.', 'Vie.', 'Sáb.', 'Dom.']
const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00',
]

function toISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function startOfWeek(date) {
  const d = new Date(date)
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  d.setHours(0, 0, 0, 0)
  return d
}

function getWeekDates(baseDate) {
  const start = startOfWeek(baseDate)
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return d
  })
}

function getMonthGrid(baseDate) {
  const year = baseDate.getFullYear()
  const month = baseDate.getMonth()
  const first = new Date(year, month, 1)
  const last = new Date(year, month + 1, 0)
  const start = startOfWeek(first)
  const end = new Date(last)
  const endDay = end.getDay() === 0 ? 6 : end.getDay() - 1
  end.setDate(end.getDate() + (6 - endDay))

  const dates = []
  const cursor = new Date(start)
  while (cursor <= end) {
    dates.push(new Date(cursor))
    cursor.setDate(cursor.getDate() + 1)
  }
  return dates
}

function addMonths(date, months) {
  const d = new Date(date)
  d.setMonth(d.getMonth() + months)
  return d
}

function addDays(date, days) {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

function getDatesInRange(startDate, endDate) {
  const out = []
  const cursor = new Date(startDate)
  while (cursor <= endDate) {
    out.push(new Date(cursor))
    cursor.setDate(cursor.getDate() + 1)
  }
  return out
}

function buildStandardContent(clientName, duration = '2months') {
  const now = new Date()
  const end =
    duration === '1week'
      ? addDays(now, 6)
      : duration === '1month'
        ? addMonths(now, 1)
        : addMonths(now, 2)

  const dates = getDatesInRange(now, end)
  const items = []

  dates.forEach((date) => {
    const iso = toISODate(date)
    const weekday = date.getDay()

    ;['09:30', '12:00', '15:00', '18:00'].forEach((time) => {
      items.push({
        id: `${clientName}-${iso}-${time}-story-${Math.random().toString(36).slice(2, 8)}`,
        client: clientName,
        title: `Story programada ${time}`,
        channel: 'Instagram Stories',
        objective: 'Presencia diaria',
        date: iso,
        time,
        type: 'Story',
        status: 'Pendiente',
        owner: '',
      })
    })

    if (weekday === 3) {
      items.push({
        id: `${clientName}-${iso}-reel-${Math.random().toString(36).slice(2, 8)}`,
        client: clientName,
        title: 'Reel semanal',
        channel: 'Instagram',
        objective: 'Engagement',
        date: iso,
        time: '11:00',
        type: 'Reel',
        status: 'Pendiente',
        owner: '',
      })
    }

    if (weekday === 5) {
      items.push({
        id: `${clientName}-${iso}-post-${Math.random().toString(36).slice(2, 8)}`,
        client: clientName,
        title: 'Publicación semanal',
        channel: 'Instagram / Facebook',
        objective: 'Visibilidad',
        date: iso,
        time: '13:00',
        type: 'Publicación',
        status: 'Pendiente',
        owner: '',
      })
    }
  })

  return items
}

function statusClass(status) {
  return status.toLowerCase().replaceAll(' ', '-')
}

function getInitialProfiles() {
  return {
    constanza: {
      name: 'Constanza',
      phone: '',
      role: 'Community Manager',
      photo: constanzaPhoto,
    },
    barbara: {
      name: 'Bárbara',
      phone: '',
      role: 'Coordinador',
      photo: barbaraPhoto,
    },
    diego: {
      name: 'Diego',
      phone: '',
      role: 'Vidógrafo',
      photo: diegoPhoto,
    },
  }
}

export default function App() {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [loggedUser, setLoggedUser] = useState(null)
  const [loginData, setLoginData] = useState({ username: '', password: '' })
  const [loginError, setLoginError] = useState('')

  const [clients, setClients] = useState(INITIAL_CLIENTS)
  const [profiles, setProfiles] = useState(getInitialProfiles)
  const [contentItems, setContentItems] = useState(() =>
    INITIAL_CLIENTS.flatMap((client) => buildStandardContent(client.name, '2months'))
  )

  const [activeSection, setActiveSection] = useState('home')
  const [selectedClient, setSelectedClient] = useState('Todos')
  const [search, setSearch] = useState('')
  const [calendarView, setCalendarView] = useState('week')
  const [calendarDate, setCalendarDate] = useState(new Date())

  const [showContentModal, setShowContentModal] = useState(false)
  const [showClientModal, setShowClientModal] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [selectedCalendarItem, setSelectedCalendarItem] = useState(null)
  const [selectedClientDetail, setSelectedClientDetail] = useState(null)

  const [revealPasswordOpen, setRevealPasswordOpen] = useState(false)
  const [revealPasswordInput, setRevealPasswordInput] = useState('')
  const [revealAllowed, setRevealAllowed] = useState(false)

  const [editingClient, setEditingClient] = useState(null)

  const [newClient, setNewClient] = useState({
    name: '',
    address: '',
    contact: '',
    manager: '',
    role: '',
    instagramUser: '',
    instagramPassword: '',
    scheduleMode: '2months',
  })

  const [contentForm, setContentForm] = useState({
    client: '',
    title: '',
    channel: '',
    objective: '',
    date: '',
    time: '',
    type: 'Reel',
    status: 'Pendiente',
    owner: '',
    mode: 'single',
  })

  const filteredItems = useMemo(() => {
    return contentItems.filter((item) => {
      const matchesClient = selectedClient === 'Todos' || item.client === selectedClient
      const term = search.toLowerCase()
      const matchesSearch =
        item.title.toLowerCase().includes(term) ||
        item.client.toLowerCase().includes(term) ||
        item.channel.toLowerCase().includes(term) ||
        item.objective.toLowerCase().includes(term) ||
        item.type.toLowerCase().includes(term)

      return matchesClient && matchesSearch
    })
  }, [contentItems, selectedClient, search])

  const summary = useMemo(() => {
    const base =
      selectedClient === 'Todos'
        ? contentItems
        : contentItems.filter((c) => c.client === selectedClient)

    return {
      total: base.length,
      pending: base.filter((c) => c.status === 'Pendiente').length,
      inProgress: base.filter((c) => c.status === 'En proceso').length,
      approved: base.filter((c) => c.status === 'Aprobado').length,
      finished: base.filter((c) => c.status === 'Finalizado').length,
    }
  }, [contentItems, selectedClient])

  const reportStats = useMemo(() => {
    const base =
      selectedClient === 'Todos'
        ? contentItems
        : contentItems.filter((c) => c.client === selectedClient)

    return {
      stories: base.filter((i) => i.type === 'Story').length,
      reels: base.filter((i) => i.type === 'Reel').length,
      publicaciones: base.filter((i) => i.type === 'Publicación').length,
      publicados: base.filter((i) => i.status === 'Publicado').length,
      finalizados: base.filter((i) => i.status === 'Finalizado').length,
    }
  }, [contentItems, selectedClient])

  const weekDates = useMemo(() => getWeekDates(calendarDate), [calendarDate])
  const monthDates = useMemo(() => getMonthGrid(calendarDate), [calendarDate])

  const currentProfileKey = useMemo(() => {
    if (!loggedUser) return null
    const raw = loggedUser.username.toLowerCase()
    if (raw === 'bárbara') return 'barbara'
    return raw
  }, [loggedUser])

  const currentProfile = currentProfileKey ? profiles[currentProfileKey] : null

  function handleLoginChange(e) {
    const { name, value } = e.target
    setLoginData((prev) => ({ ...prev, [name]: value }))
  }

  function handleLogin(e) {
    e.preventDefault()
    setLoginError('')

    const normalized = loginData.username.trim().toLowerCase()
    const user = USERS.find((u) => u.username === normalized)

    if (!user) {
      setLoginError('Usuario no encontrado.')
      return
    }

    if (loginData.password !== user.password) {
      setLoginError('Clave incorrecta. Respeta mayúsculas y minúsculas.')
      return
    }

    setLoggedUser(user)
    setShowLoginModal(false)
    setLoginData({ username: '', password: '' })
  }

  function logout() {
    setLoggedUser(null)
    setActiveSection('home')
  }

  function openNewContentModal(prefill = {}) {
    setContentForm({
      client: clients[0]?.name || '',
      title: '',
      channel: '',
      objective: '',
      date: '',
      time: '',
      type: 'Reel',
      status: 'Pendiente',
      owner: loggedUser?.displayName || '',
      mode: 'single',
      ...prefill,
    })
    setShowContentModal(true)
  }

  function handleContentFormChange(e) {
    const { name, value } = e.target
    setContentForm((prev) => ({ ...prev, [name]: value }))
  }

  function generateDatesFromMode() {
    if (contentForm.mode === 'single') return contentForm.date ? [contentForm.date] : []
    if (contentForm.mode === 'week') return weekDates.map(toISODate)
    if (contentForm.mode === 'month') {
      return monthDates.filter((d) => d.getMonth() === calendarDate.getMonth()).map(toISODate)
    }
    return []
  }

  function saveContent(e) {
    e.preventDefault()

    if (!contentForm.client || !contentForm.title || !contentForm.channel) {
      alert('Completa cliente, nombre y canal.')
      return
    }

    const datesToCreate = generateDatesFromMode()
    if (datesToCreate.length === 0) {
      alert('Selecciona fecha o modo de calendarización.')
      return
    }

    const newItems = datesToCreate.map((date) => ({
      id: `${contentForm.client}-${date}-${contentForm.time || '00:00'}-${Math.random().toString(36).slice(2, 8)}`,
      client: contentForm.client,
      title: contentForm.title,
      channel: contentForm.channel,
      objective: contentForm.objective,
      date,
      time: contentForm.time,
      type: contentForm.type,
      status: contentForm.status,
      owner: contentForm.owner,
    }))

    setContentItems((prev) => [...newItems, ...prev])
    setShowContentModal(false)
    setActiveSection('calendar')
  }

  function deleteContent(id) {
    setContentItems((prev) => prev.filter((c) => c.id !== id))
  }

  function changeContentStatus(id, newStatus) {
    setContentItems((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    )
  }

  function handleNewClientChange(e) {
    const { name, value } = e.target
    setNewClient((prev) => ({ ...prev, [name]: value }))
  }

  function addClient(e) {
    e.preventDefault()
    const cleanName = newClient.name.trim()
    if (!cleanName) {
      alert('Debes ingresar el nombre del cliente.')
      return
    }

    const exists = clients.some((client) => client.name.toLowerCase() === cleanName.toLowerCase())
    if (exists) {
      alert('Ese cliente ya existe.')
      return
    }

    const createdClient = { id: Date.now(), ...newClient, name: cleanName }
    setClients((prev) => [...prev, createdClient])

    const automaticItems = buildStandardContent(cleanName, newClient.scheduleMode)
    setContentItems((prev) => [...automaticItems, ...prev])

    setNewClient({
      name: '',
      address: '',
      contact: '',
      manager: '',
      role: '',
      instagramUser: '',
      instagramPassword: '',
      scheduleMode: '2months',
    })
    setShowClientModal(false)
  }

  function openEditClient(client) {
    setEditingClient({ ...client })
  }

  function handleEditClientChange(e) {
    const { name, value } = e.target
    setEditingClient((prev) => ({ ...prev, [name]: value }))
  }

  function saveEditedClient(e) {
    e.preventDefault()
    if (!editingClient?.name?.trim()) {
      alert('El cliente debe tener nombre.')
      return
    }

    const oldName = clients.find((c) => c.id === editingClient.id)?.name || editingClient.name

    setClients((prev) => prev.map((client) => (
      client.id === editingClient.id ? editingClient : client
    )))

    if (oldName !== editingClient.name) {
      setContentItems((prev) =>
        prev.map((item) =>
          item.client === oldName ? { ...item, client: editingClient.name } : item
        )
      )
      if (selectedClient === oldName) setSelectedClient(editingClient.name)
    }

    if (selectedClientDetail?.id === editingClient.id) {
      setSelectedClientDetail(editingClient)
    }

    setEditingClient(null)
  }

  function removeClient(clientName) {
    const hasItems = contentItems.some((c) => c.client === clientName)
    if (hasItems) {
      alert('No puedes eliminar este cliente porque tiene contenidos asociados.')
      return
    }

    setClients((prev) => prev.filter((c) => c.name !== clientName))
    if (selectedClient === clientName) setSelectedClient('Todos')
  }

  function openClientDetail(client) {
    setSelectedClientDetail(client)
    setRevealAllowed(false)
    setRevealPasswordInput('')
  }

  function validateRevealPassword(e) {
    e.preventDefault()
    if (revealPasswordInput === loggedUser.password) {
      setRevealAllowed(true)
      setRevealPasswordOpen(false)
    } else {
      alert('Clave incorrecta.')
    }
  }

  function visibleCalendarItemsForDay(dateIso) {
    return filteredItems
      .filter((item) => item.date === dateIso)
      .sort((a, b) => (a.time || '').localeCompare(b.time || ''))
  }

  function visibleCalendarItemForSlot(dateIso, slot) {
    return filteredItems.find((item) => item.date === dateIso && item.time === slot)
  }

  function goPrevPeriod() {
    const next = new Date(calendarDate)
    if (calendarView === 'week') next.setDate(next.getDate() - 7)
    else next.setMonth(next.getMonth() - 1)
    setCalendarDate(next)
  }

  function goNextPeriod() {
    const next = new Date(calendarDate)
    if (calendarView === 'week') next.setDate(next.getDate() + 7)
    else next.setMonth(next.getMonth() + 1)
    setCalendarDate(next)
  }

  function handleProfileFieldChange(e) {
    const { name, value } = e.target
    if (!currentProfileKey) return
    setProfiles((prev) => ({
      ...prev,
      [currentProfileKey]: {
        ...prev[currentProfileKey],
        [name]: value,
      },
    }))
  }

  function handleProfilePhotoChange(e) {
    const file = e.target.files?.[0]
    if (!file || !currentProfileKey) return
    const imageUrl = URL.createObjectURL(file)

    setProfiles((prev) => ({
      ...prev,
      [currentProfileKey]: {
        ...prev[currentProfileKey],
        photo: imageUrl,
      },
    }))
  }

  function renderPartnersBand() {
    return (
      <div className="partners-band">
        {LANDING_PARTNERS.map((logo) => (
          <div key={logo.name} className="partners-band-item">
            <img src={logo.src} alt={logo.name} />
          </div>
        ))}
      </div>
    )
  }

  function renderLanding() {
    return (
      <div className="landing-screen" style={{ backgroundImage: `url(${landingBg})` }}>
        <div className="landing-overlay">
          <div className="landing-left">
            <h1 className="landing-title">DASHBOARD</h1>

            <p className="landing-description">
              <span className="landing-description-line">INGRESA CON TU USUARIO Y CONTRASEÑA</span>
              <span className="landing-description-line">PARA ACCEDER A LA GESTIÓN DE CONTENIDOS.</span>
            </p>

            <div className="landing-button-wrap">
              <button className="landing-login-btn" onClick={() => setShowLoginModal(true)}>
                INICIAR SESIÓN
              </button>
            </div>

            <div className="landing-logos">
              {LANDING_PARTNERS.map((logo) => (
                <div key={logo.name} className="landing-logo-item">
                  <img src={logo.src} alt={logo.name} />
                </div>
              ))}
            </div>
          </div>

          <div className="landing-right">
            <img src={mockupPhone} alt="Mockup Punto Focal" className="landing-mockup" />
          </div>
        </div>
      </div>
    )
  }

  function renderHome() {
    return (
      <section className="page-section">
        <div className="hero-card">
          <div className="hero-text">
            <span className="eyebrow">GESTIÓN ESTRATÉGICA</span>
            <h1 className="bebas-title">GESTIONA TU ESTRATEGIA DE MARKETING CON UNA VISTA PANORÁMICA</h1>
            <p className="bebas-copy">
              Logra la visibilidad que necesitas para controlar todos tus contenidos en curso y tomar decisiones estratégicas sobre los objetivos de las empresas con las que trabajamos.
            </p>

            <div className="hero-controls">
              <select value={selectedClient} onChange={(e) => setSelectedClient(e.target.value)} className="input">
                <option>Todos</option>
                {clients.map((client) => (
                  <option key={client.id}>{client.name}</option>
                ))}
              </select>

              <div className="hero-buttons">
                <button className="primary-btn" onClick={() => openNewContentModal()}>
                  NUEVO CONTENIDO
                </button>
                <button className="secondary-btn" onClick={() => setActiveSection('calendar')}>
                  VER PLANIFICACIÓN
                </button>
              </div>
            </div>
          </div>

          <div className="summary-grid">
            <article className="summary-card">
              <span>TOTAL CONTENIDOS</span>
              <strong>{summary.total}</strong>
            </article>
            <article className="summary-card">
              <span>PENDIENTES</span>
              <strong>{summary.pending}</strong>
            </article>
            <article className="summary-card">
              <span>EN PROCESO</span>
              <strong>{summary.inProgress}</strong>
            </article>
            <article className="summary-card">
              <span>APROBADOS</span>
              <strong>{summary.approved}</strong>
            </article>
            <article className="summary-card">
              <span>FINALIZADOS</span>
              <strong>{summary.finished}</strong>
            </article>
          </div>
        </div>

        {renderPartnersBand()}
      </section>
    )
  }

  function renderContent() {
    return (
      <section className="page-section">
        <div className="panel">
          <div className="panel-top wrap">
            <div>
              <span className="eyebrow small">GESTIÓN</span>
              <h2 className="section-title">CONTENIDO</h2>
            </div>

            <div className="toolbar">
              <input className="input" placeholder="Buscar cliente o contenido" value={search} onChange={(e) => setSearch(e.target.value)} />
              <select className="input" value={selectedClient} onChange={(e) => setSelectedClient(e.target.value)}>
                <option>Todos</option>
                {clients.map((client) => (
                  <option key={client.id}>{client.name}</option>
                ))}
              </select>
              <button className="primary-btn" onClick={() => openNewContentModal()}>
                NUEVO CONTENIDO
              </button>
            </div>
          </div>

          <div className="content-card-grid">
            {filteredItems.map((item) => (
              <article key={item.id} className={`content-card card-${statusClass(item.status)}`}>
                <div className="content-card-top">
                  <div>
                    <p className="content-client">{item.client}</p>
                    <h3 className="card-title">{item.title}</h3>
                  </div>
                  <span className={`status-badge ${statusClass(item.status)}`}>{item.status}</span>
                </div>

                <div className="content-meta bebas-copy">
                  <span><strong>Tipo:</strong> {item.type}</span>
                  <span><strong>Canal:</strong> {item.channel}</span>
                  <span><strong>Objetivo:</strong> {item.objective || '-'}</span>
                  <span><strong>Fecha:</strong> {item.date}</span>
                  <span><strong>Hora:</strong> {item.time || '-'}</span>
                  <span><strong>Responsable:</strong> {item.owner || '-'}</span>
                </div>

                <div className="content-actions">
                  <select className="input" value={item.status} onChange={(e) => changeContentStatus(item.id, e.target.value)}>
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>

                  <button className="danger-btn" onClick={() => deleteContent(item.id)}>
                    ELIMINAR
                  </button>
                </div>
              </article>
            ))}

            {filteredItems.length === 0 && <div className="empty-state bebas-copy">no hay contenidos para mostrar.</div>}
          </div>
        </div>
      </section>
    )
  }

  function renderWeeklyCalendar() {
    return (
      <div className="calendar-week-wrapper">
        <div className="calendar-week-header">
          <div className="time-col-header"></div>
          {weekDates.map((date, index) => (
            <div key={toISODate(date)} className="day-header">
              <strong>{WEEK_DAYS[index].toUpperCase()}</strong>
              <span>{date.getDate()}</span>
            </div>
          ))}
        </div>

        <div className="calendar-week-body">
          {TIME_SLOTS.map((slot) => (
            <div key={slot} className="time-row">
              <div className="time-label">{slot}</div>

              {weekDates.map((date) => {
                const iso = toISODate(date)
                const item = visibleCalendarItemForSlot(iso, slot)

                return (
                  <div
                    key={`${iso}-${slot}`}
                    className="calendar-slot"
                    onClick={() =>
                      !item &&
                      openNewContentModal({
                        date: iso,
                        time: slot,
                        client: selectedClient !== 'Todos' ? selectedClient : (clients[0]?.name || ''),
                        mode: 'single',
                      })
                    }
                  >
                    {item ? (
                      <button
                        type="button"
                        className={`calendar-pill ${statusClass(item.status)}`}
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedCalendarItem(item)
                        }}
                      >
                        <strong>{item.type.toUpperCase()}</strong>
                        <span>{item.title}</span>
                        <small>{item.time}</small>
                      </button>
                    ) : null}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    )
  }

  function renderMonthlyCalendar() {
    return (
      <div className="calendar-month-wrapper">
        <div className="calendar-month-header">
          {WEEK_DAYS.map((day) => (
            <div key={day} className="month-head">{day.toUpperCase()}</div>
          ))}
        </div>

        <div className="calendar-month-grid">
          {monthDates.map((date) => {
            const iso = toISODate(date)
            const items = visibleCalendarItemsForDay(iso)
            const isCurrentMonth = date.getMonth() === calendarDate.getMonth()

            return (
              <div
                key={iso}
                className={`month-cell ${isCurrentMonth ? '' : 'outside'}`}
                onClick={() =>
                  openNewContentModal({
                    date: iso,
                    client: selectedClient !== 'Todos' ? selectedClient : (clients[0]?.name || ''),
                    mode: 'single',
                  })
                }
              >
                <div className="month-date">{date.getDate()}</div>

                <div className="month-items">
                  {items.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`month-pill ${statusClass(item.status)}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedCalendarItem(item)
                      }}
                    >
                      {item.time ? `${item.time} · ` : ''}{item.title}
                    </button>
                  ))}
                  {items.length > 4 && <div className="more-items">+{items.length - 4} más</div>}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  function renderCalendar() {
    return (
      <section className="page-section">
        <div className="panel">
          <div className="panel-top wrap">
            <div>
              <span className="eyebrow small">AGENDA</span>
              <h2 className="section-title">CALENDARIO DE MARKETING</h2>
            </div>

            <div className="toolbar">
              <select className="input" value={selectedClient} onChange={(e) => setSelectedClient(e.target.value)}>
                <option>Todos</option>
                {clients.map((client) => (
                  <option key={client.id}>{client.name}</option>
                ))}
              </select>

              <select className="input" value={calendarView} onChange={(e) => setCalendarView(e.target.value)}>
                <option value="week">Vista semanal</option>
                <option value="month">Vista mensual</option>
              </select>

              <button className="secondary-btn" onClick={goPrevPeriod}>←</button>
              <button className="secondary-btn" onClick={goNextPeriod}>→</button>

              <button className="primary-btn" onClick={() => openNewContentModal()}>
                NUEVO CONTENIDO
              </button>
            </div>
          </div>

          {calendarView === 'week' ? renderWeeklyCalendar() : renderMonthlyCalendar()}
        </div>
      </section>
    )
  }

  function renderClients() {
    const visibleClients = clients.filter((client) => client.name.toLowerCase().includes(search.toLowerCase()))

    return (
      <section className="page-section">
        <div className="panel">
          <div className="panel-top wrap">
            <div>
              <span className="eyebrow small">EMPRESAS</span>
              <h2 className="section-title">CLIENTES</h2>
            </div>

            <div className="toolbar">
              <input className="input" placeholder="Buscar cliente" value={search} onChange={(e) => setSearch(e.target.value)} />
              {loggedUser.role === 'admin' && (
                <button className="primary-btn" onClick={() => setShowClientModal(true)}>
                  AGREGAR CLIENTE
                </button>
              )}
            </div>
          </div>

          <div className="clients-grid">
            {visibleClients.map((client) => {
              const count = contentItems.filter((item) => item.client === client.name).length
              return (
                <article key={client.id} className="client-modern-card" onClick={() => openClientDetail(client)}>
                  <div className="client-modern-top">
                    <h3 className="card-title">{client.name}</h3>
                    <span>{count} contenido(s)</span>
                  </div>
                  <p className="bebas-copy">{client.manager || 'Sin encargado asignado'}</p>
                  <small className="bebas-copy">{client.contact || 'Sin contacto registrado'}</small>

                  <div className="client-card-actions">
                    <button
                      className="secondary-btn small-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        openEditClient(client)
                      }}
                    >
                      MODIFICAR
                    </button>

                    {loggedUser.role === 'admin' && (
                      <button
                        className="danger-btn small"
                        onClick={(e) => {
                          e.stopPropagation()
                          removeClient(client.name)
                        }}
                      >
                        ELIMINAR
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  function renderTeam() {
    return (
      <section className="page-section">
        <div className="panel">
          <div className="panel-top">
            <div>
              <span className="eyebrow small">EQUIPO</span>
              <h2 className="section-title">NUESTRO EQUIPO</h2>
            </div>
          </div>

          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.id} className="team-card">
                <img src={member.photo} alt={member.name} className="team-photo" />
                <h3 className="card-title">{member.name.toUpperCase()}</h3>
                <p className="bebas-copy">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }

  function renderReports() {
    const byClient = clients.map((client) => {
      const items = contentItems.filter((i) => i.client === client.name)
      return {
        name: client.name,
        total: items.length,
        stories: items.filter((i) => i.type === 'Story').length,
        reels: items.filter((i) => i.type === 'Reel').length,
        publicaciones: items.filter((i) => i.type === 'Publicación').length,
        publicados: items.filter((i) => i.status === 'Publicado').length,
        finalizados: items.filter((i) => i.status === 'Finalizado').length,
      }
    })

    return (
      <section className="page-section">
        <div className="reports-grid">
          <div className="panel">
            <div className="panel-top">
              <div>
                <span className="eyebrow small">INDICADORES</span>
                <h2 className="section-title">RESUMEN DE TRABAJO</h2>
              </div>
            </div>

            <div className="summary-grid reports-summary">
              <article className="summary-card">
                <span>STORIES</span>
                <strong>{reportStats.stories}</strong>
              </article>
              <article className="summary-card">
                <span>REELS</span>
                <strong>{reportStats.reels}</strong>
              </article>
              <article className="summary-card">
                <span>PUBLICACIONES</span>
                <strong>{reportStats.publicaciones}</strong>
              </article>
              <article className="summary-card">
                <span>PUBLICADOS</span>
                <strong>{reportStats.publicados}</strong>
              </article>
              <article className="summary-card">
                <span>FINALIZADOS</span>
                <strong>{reportStats.finalizados}</strong>
              </article>
            </div>
          </div>

          <div className="panel">
            <div className="panel-top">
              <div>
                <span className="eyebrow small">DETALLE</span>
                <h2 className="section-title">REPORTE POR CLIENTE</h2>
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>CLIENTE</th>
                    <th>TOTAL</th>
                    <th>STORIES</th>
                    <th>REELS</th>
                    <th>PUBLICACIONES</th>
                    <th>PUBLICADOS</th>
                    <th>FINALIZADOS</th>
                  </tr>
                </thead>
                <tbody>
                  {byClient.map((row) => (
                    <tr key={row.name}>
                      <td>{row.name}</td>
                      <td>{row.total}</td>
                      <td>{row.stories}</td>
                      <td>{row.reels}</td>
                      <td>{row.publicaciones}</td>
                      <td>{row.publicados}</td>
                      <td>{row.finalizados}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {renderPartnersBand()}
      </section>
    )
  }

  if (!loggedUser) {
    return (
      <>
        {renderLanding()}

        {showLoginModal && (
          <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
            <div className="modal-card small login-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-top">
                <div>
                  <span className="eyebrow small">ACCESO PRIVADO</span>
                  <h2 className="section-title">INICIAR SESIÓN</h2>
                </div>
                <button className="close-btn" onClick={() => setShowLoginModal(false)}>×</button>
              </div>

              <form className="modal-form" onSubmit={handleLogin}>
                <input
                  className="input"
                  type="text"
                  name="username"
                  placeholder="Usuario"
                  value={loginData.username}
                  onChange={handleLoginChange}
                />
                <input
                  className="input"
                  type="password"
                  name="password"
                  placeholder="Contraseña"
                  value={loginData.password}
                  onChange={handleLoginChange}
                />
                <button className="primary-btn full" type="submit">
                  INGRESAR
                </button>
              </form>

              {loginError && <div className="error-box">{loginError}</div>}
            </div>
          </div>
        )}
      </>
    )
  }

  return (
    <div className="dashboard dashboard-app-bg" style={{ backgroundImage: `url(${landingBg})` }}>
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-logo-wrap">
            <img src={appLogoBlack} alt="Logo Punto Focal" className="brand-logo dark-logo" />
          </div>
          <div>
            <h2 className="sidebar-title">PLANO FOCAL</h2>
            <p className="bebas-copy">Marketing dashboard</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {SECTIONS.map((section) => (
            <button
              key={section.key}
              className={`nav-btn ${activeSection === section.key ? 'active' : ''}`}
              onClick={() => setActiveSection(section.key)}
            >
              {section.label.toUpperCase()}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main-area">
        <header className="topbar topbar-with-profile">
          <div>
            <h1 className="section-title">
              {(SECTIONS.find((s) => s.key === activeSection)?.label || 'Dashboard').toUpperCase()}
            </h1>
            <p className="bebas-copy">
              Bienvenido, {loggedUser.displayName}. Gestiona contenidos, clientes y planificación.
            </p>
          </div>

          <button className="profile-top-button" onClick={() => setShowProfileModal(true)}>
            {currentProfile?.photo && (
              <img src={currentProfile.photo} alt={currentProfile.name} className="profile-top-avatar" />
            )}
            <span>MI PERFIL</span>
          </button>
        </header>

        {activeSection === 'home' && renderHome()}
        {activeSection === 'content' && renderContent()}
        {activeSection === 'calendar' && renderCalendar()}
        {activeSection === 'clients' && renderClients()}
        {activeSection === 'team' && renderTeam()}
        {activeSection === 'reports' && renderReports()}

        {showContentModal && (
          <div className="modal-overlay" onClick={() => setShowContentModal(false)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-top">
                <div>
                  <span className="eyebrow small">NUEVO CONTENIDO</span>
                  <h2 className="section-title">CREAR CONTENIDO</h2>
                </div>
                <button className="close-btn" onClick={() => setShowContentModal(false)}>×</button>
              </div>

              <form className="modal-form" onSubmit={saveContent}>
                <select className="input" name="client" value={contentForm.client} onChange={handleContentFormChange}>
                  <option value="">Selecciona un cliente</option>
                  {clients.map((client) => (
                    <option key={client.id}>{client.name}</option>
                  ))}
                </select>

                <input className="input" name="title" placeholder="Nombre del contenido" value={contentForm.title} onChange={handleContentFormChange} />
                <input className="input" name="channel" placeholder="Canal o plataforma" value={contentForm.channel} onChange={handleContentFormChange} />
                <input className="input" name="objective" placeholder="Objetivo" value={contentForm.objective} onChange={handleContentFormChange} />

                <select className="input" name="mode" value={contentForm.mode} onChange={handleContentFormChange}>
                  <option value="single">Un solo día</option>
                  <option value="week">Toda la semana visible</option>
                  <option value="month">Todo el mes visible</option>
                </select>

                {contentForm.mode === 'single' && (
                  <input className="input" type="date" name="date" value={contentForm.date} onChange={handleContentFormChange} />
                )}

                <input className="input" type="time" name="time" value={contentForm.time} onChange={handleContentFormChange} />

                <select className="input" name="type" value={contentForm.type} onChange={handleContentFormChange}>
                  {TYPE_OPTIONS.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>

                <select className="input" name="status" value={contentForm.status} onChange={handleContentFormChange}>
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>

                <input className="input" name="owner" placeholder="Responsable" value={contentForm.owner} onChange={handleContentFormChange} />

                <button className="primary-btn full" type="submit">
                  GUARDAR CONTENIDO
                </button>
              </form>
            </div>
          </div>
        )}

        {showClientModal && loggedUser.role === 'admin' && (
          <div className="modal-overlay" onClick={() => setShowClientModal(false)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-top">
                <div>
                  <span className="eyebrow small">ADMINISTRADOR</span>
                  <h2 className="section-title">AGREGAR CLIENTE</h2>
                </div>
                <button className="close-btn" onClick={() => setShowClientModal(false)}>×</button>
              </div>

              <form className="modal-form" onSubmit={addClient}>
                <input className="input" name="name" placeholder="Nombre del cliente" value={newClient.name} onChange={handleNewClientChange} />
                <input className="input" name="address" placeholder="Dirección" value={newClient.address} onChange={handleNewClientChange} />
                <input className="input" name="contact" placeholder="Contacto" value={newClient.contact} onChange={handleNewClientChange} />
                <input className="input" name="manager" placeholder="Nombre del encargado" value={newClient.manager} onChange={handleNewClientChange} />
                <input className="input" name="role" placeholder="Cargo" value={newClient.role} onChange={handleNewClientChange} />
                <input className="input" name="instagramUser" placeholder="Usuario de Instagram" value={newClient.instagramUser} onChange={handleNewClientChange} />
                <input className="input" name="instagramPassword" placeholder="Contraseña de Instagram" value={newClient.instagramPassword} onChange={handleNewClientChange} />

                <select className="input" name="scheduleMode" value={newClient.scheduleMode} onChange={handleNewClientChange}>
                  <option value="1week">Calendarización estándar por 1 semana</option>
                  <option value="1month">Calendarización estándar por 1 mes</option>
                  <option value="2months">Calendarización estándar por 2 meses</option>
                </select>

                <button className="primary-btn full" type="submit">
                  GUARDAR CLIENTE
                </button>
              </form>
            </div>
          </div>
        )}

        {editingClient && (
          <div className="modal-overlay" onClick={() => setEditingClient(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-top">
                <div>
                  <span className="eyebrow small">CLIENTE</span>
                  <h2 className="section-title">MODIFICAR NEGOCIO</h2>
                </div>
                <button className="close-btn" onClick={() => setEditingClient(null)}>×</button>
              </div>

              <form className="modal-form" onSubmit={saveEditedClient}>
                <input className="input" name="name" placeholder="Nombre del cliente" value={editingClient.name} onChange={handleEditClientChange} />
                <input className="input" name="address" placeholder="Dirección" value={editingClient.address} onChange={handleEditClientChange} />
                <input className="input" name="contact" placeholder="Contacto" value={editingClient.contact} onChange={handleEditClientChange} />
                <input className="input" name="manager" placeholder="Nombre del encargado" value={editingClient.manager} onChange={handleEditClientChange} />
                <input className="input" name="role" placeholder="Cargo" value={editingClient.role} onChange={handleEditClientChange} />
                <input className="input" name="instagramUser" placeholder="Usuario de Instagram" value={editingClient.instagramUser} onChange={handleEditClientChange} />
                <input className="input" name="instagramPassword" placeholder="Contraseña de Instagram" value={editingClient.instagramPassword} onChange={handleEditClientChange} />
                <select className="input" name="scheduleMode" value={editingClient.scheduleMode} onChange={handleEditClientChange}>
                  <option value="1week">Calendarización estándar por 1 semana</option>
                  <option value="1month">Calendarización estándar por 1 mes</option>
                  <option value="2months">Calendarización estándar por 2 meses</option>
                </select>

                <button className="primary-btn full" type="submit">
                  GUARDAR CAMBIOS
                </button>
              </form>
            </div>
          </div>
        )}

        {selectedCalendarItem && (
          <div className="modal-overlay" onClick={() => setSelectedCalendarItem(null)}>
            <div className="modal-card small" onClick={(e) => e.stopPropagation()}>
              <div className="modal-top">
                <div>
                  <span className="eyebrow small">{selectedCalendarItem.client.toUpperCase()}</span>
                  <h2 className="section-title">{selectedCalendarItem.title.toUpperCase()}</h2>
                </div>
                <button className="close-btn" onClick={() => setSelectedCalendarItem(null)}>×</button>
              </div>

              <div className="calendar-detail bebas-copy">
                <p><strong>Tipo:</strong> {selectedCalendarItem.type}</p>
                <p><strong>Canal:</strong> {selectedCalendarItem.channel}</p>
                <p><strong>Fecha:</strong> {selectedCalendarItem.date}</p>
                <p><strong>Hora:</strong> {selectedCalendarItem.time || '-'}</p>

                <select
                  className="input"
                  value={selectedCalendarItem.status}
                  onChange={(e) => {
                    changeContentStatus(selectedCalendarItem.id, e.target.value)
                    setSelectedCalendarItem((prev) => ({ ...prev, status: e.target.value }))
                  }}
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {selectedClientDetail && (
          <div className="modal-overlay" onClick={() => setSelectedClientDetail(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-top">
                <div>
                  <span className="eyebrow small">FICHA DE CLIENTE</span>
                  <h2 className="section-title">{selectedClientDetail.name.toUpperCase()}</h2>
                </div>
                <button className="close-btn" onClick={() => setSelectedClientDetail(null)}>×</button>
              </div>

              <div className="client-detail-grid bebas-copy">
                <div><strong>Dirección:</strong> {selectedClientDetail.address || '-'}</div>
                <div><strong>Contacto:</strong> {selectedClientDetail.contact || '-'}</div>
                <div><strong>Encargado:</strong> {selectedClientDetail.manager || '-'}</div>
                <div><strong>Cargo:</strong> {selectedClientDetail.role || '-'}</div>
                <div><strong>Instagram:</strong> {selectedClientDetail.instagramUser || '-'}</div>

                <div className="password-row">
                  <strong>Contraseña de Instagram:</strong>
                  <span className={revealAllowed ? '' : 'blurred-password'}>
                    {selectedClientDetail.instagramPassword || '-'}
                  </span>
                  {selectedClientDetail.instagramPassword && (
                    <button className="secondary-btn" onClick={() => setRevealPasswordOpen(true)}>
                      VER
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {revealPasswordOpen && (
          <div className="modal-overlay" onClick={() => setRevealPasswordOpen(false)}>
            <div className="modal-card small" onClick={(e) => e.stopPropagation()}>
              <div className="modal-top">
                <div>
                  <span className="eyebrow small">VALIDACIÓN</span>
                  <h2 className="section-title">INGRESA TU CLAVE</h2>
                </div>
                <button className="close-btn" onClick={() => setRevealPasswordOpen(false)}>×</button>
              </div>

              <form className="modal-form" onSubmit={validateRevealPassword}>
                <input
                  className="input"
                  type="password"
                  placeholder="Tu contraseña de acceso"
                  value={revealPasswordInput}
                  onChange={(e) => setRevealPasswordInput(e.target.value)}
                />
                <button className="primary-btn full" type="submit">
                  VALIDAR
                </button>
              </form>
            </div>
          </div>
        )}

        {showProfileModal && currentProfile && (
          <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
            <div className="modal-card small" onClick={(e) => e.stopPropagation()}>
              <div className="modal-top">
                <div>
                  <span className="eyebrow small">PERFIL</span>
                  <h2 className="section-title">MI PERFIL</h2>
                </div>
                <button className="close-btn" onClick={() => setShowProfileModal(false)}>×</button>
              </div>

              <div className="profile-modal-content">
                <img src={currentProfile.photo} alt={currentProfile.name} className="profile-large-photo" />

                <input className="input" name="name" value={currentProfile.name} onChange={handleProfileFieldChange} placeholder="Nombre" />
                <input className="input" name="phone" value={currentProfile.phone} onChange={handleProfileFieldChange} placeholder="Teléfono" />
                <input className="input" name="role" value={currentProfile.role} onChange={handleProfileFieldChange} placeholder="Cargo" />
                <input className="input" type="file" accept="image/*" onChange={handleProfilePhotoChange} />

                <button className="secondary-btn full" onClick={logout}>
                  CERRAR SESIÓN
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}