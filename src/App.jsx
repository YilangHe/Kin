import { useEffect, useMemo, useRef, useState } from 'react'

const DAY = 86_400_000

function localDate(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function parseDateOnly(value) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function calendarDay(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY
}

function dateInputValue(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function useToday() {
  const [today, setToday] = useState(localDate)

  useEffect(() => {
    let timer

    function scheduleNextDay() {
      const now = new Date()
      const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = setTimeout(() => {
        setToday(localDate())
        scheduleNextDay()
      }, tomorrow - now + 1_000)
    }

    scheduleNextDay()
    return () => clearTimeout(timer)
  }, [])

  return today
}

const starterFriends = [
  {
    id: 1,
    name: 'Maya Chen',
    birthday: '1994-08-12',
    metDate: '2019-09-07',
    metStory: 'We met at Leila’s rooftop dinner and stayed late talking about our favorite cities.',
    interests: ['Ceramics', 'Hiking', 'Italian food'],
    lastMet: '2026-05-03',
    lastActivity: 'Walked the Hudson River path and found a tiny bookstore in the West Village.',
    note: 'Starting a new role this summer. Ask how the transition is going.',
    initials: 'MC',
    color: 'sage',
  },
  {
    id: 2,
    name: 'Theo Bennett',
    birthday: '1992-11-24',
    metDate: '2016-01-18',
    metStory: 'Paired together during our first week at North & Co. and bonded over terrible office coffee.',
    interests: ['Live music', 'Cycling', 'Coffee'],
    lastMet: '2026-06-29',
    lastActivity: 'Caught the Ezra Collective show at Brooklyn Steel.',
    note: 'Training for a long-distance ride in September.',
    initials: 'TB',
    color: 'clay',
  },
  {
    id: 3,
    name: 'Sofia Reyes',
    birthday: '1995-07-27',
    metDate: '2021-04-22',
    metStory: 'Met while volunteering at the neighborhood community garden.',
    interests: ['Gardening', 'Photography', 'Brunch'],
    lastMet: '2026-04-12',
    lastActivity: 'Sunday brunch at Rolo’s and a long neighborhood walk.',
    note: 'Her birthday is coming up. She mentioned wanting to try film photography.',
    initials: 'SR',
    color: 'rose',
  },
  {
    id: 4,
    name: 'Noah Williams',
    birthday: '1993-02-16',
    metDate: '2013-08-28',
    metStory: 'College orientation. We got lost looking for the same lecture hall.',
    interests: ['Running', 'Cooking', 'Architecture'],
    lastMet: '2026-07-06',
    lastActivity: 'Made hand-pulled noodles at his place.',
    note: 'Recently moved to Greenpoint and is still exploring the neighborhood.',
    initials: 'NW',
    color: 'blue',
  },
  {
    id: 5,
    name: 'Amara Okafor',
    birthday: '1994-09-08',
    metDate: '2018-06-11',
    metStory: 'Introduced by Priya after a design talk at the Cooper Hewitt.',
    interests: ['Design', 'Museums', 'Natural wine'],
    lastMet: '2026-03-22',
    lastActivity: 'Visited the Noguchi Museum on a rainy afternoon.',
    note: 'Working on a personal exhibition concept.',
    initials: 'AO',
    color: 'plum',
  },
]

const activityMap = {
  ceramics: ['Try a hand-building class', 'A relaxed studio session gives you time to make something and properly catch up.'],
  hiking: ['Take a shaded morning hike', 'A low-pressure walk fits your shared love of being outdoors.'],
  'italian food': ['Share pasta at a neighborhood spot', 'Good food and an unhurried table make conversation easy.'],
  'live music': ['Pick a small live show', 'You already share a love of music, and it gives the evening an easy anchor.'],
  cycling: ['Ride a new waterfront route', 'A casual route connects with what they are training for right now.'],
  coffee: ['Try a new coffee counter', 'Simple, spontaneous, and easy to fit into both your weeks.'],
  gardening: ['Visit the botanic garden', 'It brings you back to the interest that first connected you.'],
  photography: ['Take a photo walk', 'A slow neighborhood wander gives you something creative to do together.'],
  brunch: ['Plan a late Sunday brunch', 'A familiar favorite with plenty of room for conversation.'],
  running: ['Meet for an easy park run', 'Keep it conversational and finish with something warm to drink.'],
  cooking: ['Cook one ambitious recipe together', 'A shared project makes reconnecting feel natural.'],
  architecture: ['Walk an architecture trail', 'Explore Noah’s new neighborhood through a shared interest.'],
  design: ['Visit a small design exhibition', 'It connects with the personal exhibition they are developing.'],
  museums: ['Choose one quiet museum room', 'A focused visit leaves energy for a proper conversation after.'],
  'natural wine': ['Try a relaxed wine bar', 'A comfortable setting for an overdue, unrushed catch-up.'],
}

function Icon({ name, size = 20 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-7h6v7"/></>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    memory: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    moon: <path d="M20 15.5A8.5 8.5 0 1 1 8.5 4 7 7 0 0 0 20 15.5Z"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    arrow: <path d="m9 18 6-6-6-6"/>,
    spark: <path d="m12 3 1.45 4.55L18 9l-4.55 1.45L12 15l-1.45-4.55L6 9l4.55-1.45L12 3ZM5 16l.73 2.27L8 19l-2.27.73L5 22l-.73-2.27L2 19l2.27-.73L5 16Z"/>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    cake: <><path d="M4 14h16v7H4zM7 14V9h10v5M9 9V6M15 9V6"/><path d="M8 6c0-1 1-2 1-2s1 1 1 2M14 6c0-1 1-2 1-2s1 1 1 2"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    close: <path d="M6 6l12 12M18 6 6 18"/>,
    note: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></>,
    edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"/></>,
    chevron: <path d="m6 9 6 6 6-6"/>,
  }
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Avatar({ friend, size = 'medium' }) {
  return <div className={`avatar avatar-${size} avatar-${friend.color || 'sage'}`} aria-hidden="true">{friend.initials}</div>
}

function dayDiff(date, today = localDate()) {
  return Math.max(0, calendarDay(today) - calendarDay(parseDateOnly(date)))
}

function formatRelative(date, today = localDate()) {
  const days = dayDiff(date, today)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 14) return 'Last week'
  if (days < 60) return `${Math.floor(days / 7)} weeks ago`
  return `${Math.floor(days / 30)} months ago`
}

function birthdayDistance(birthday, today = localDate()) {
  const birth = parseDateOnly(birthday)
  let next = new Date(today.getFullYear(), birth.getMonth(), birth.getDate())
  if (calendarDay(next) < calendarDay(today)) next = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate())
  return calendarDay(next) - calendarDay(today)
}

function formatDate(date, options = { month: 'long', day: 'numeric', year: 'numeric' }) {
  const value = typeof date === 'string' ? parseDateOnly(date) : date
  return new Intl.DateTimeFormat('en-US', options).format(value)
}

function recommendationFor(friend, today) {
  const days = dayDiff(friend.lastMet, today)
  const birthday = birthdayDistance(friend.birthday, today)
  const interest = friend.interests[0]
  const activity = activityMap[interest.toLowerCase()] || ['Take a long neighborhood walk', 'It is simple to plan and leaves plenty of space to reconnect.']
  const score = days + (birthday <= 21 ? 35 : 0)
  const reasons = []
  if (days > 45) reasons.push(`You haven’t seen each other in ${days} days`)
  else reasons.push(`Your last catch-up was ${formatRelative(friend.lastMet, today).toLowerCase()}`)
  if (birthday <= 21) reasons.push(`${friend.name.split(' ')[0]}’s birthday is in ${birthday} days`)
  reasons.push(`You both enjoy ${interest.toLowerCase()}`)
  return { friend, activity, score, reasons }
}

function App() {
  const [friends, setFriends] = useState(() => {
    const saved = localStorage.getItem('kin-friends')
    return saved ? JSON.parse(saved) : starterFriends
  })
  const [view, setView] = useState('today')
  const [theme, setTheme] = useState(() => localStorage.getItem('kin-theme') || 'light')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [logFriend, setLogFriend] = useState(null)
  const [toast, setToast] = useState('')
  const addDialog = useRef(null)
  const logDialog = useRef(null)
  const today = useToday()
  const todayValue = dateInputValue(today)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('kin-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#181b18' : '#f4f2ec')
  }, [theme])

  useEffect(() => localStorage.setItem('kin-friends', JSON.stringify(friends)), [friends])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  const recommendations = useMemo(() => friends.map(friend => recommendationFor(friend, today)).sort((a, b) => b.score - a.score), [friends, today])
  const visibleFriends = friends.filter(friend => `${friend.name} ${friend.interests.join(' ')}`.toLowerCase().includes(search.toLowerCase()))
  const upcomingBirthdays = [...friends].sort((a, b) => birthdayDistance(a.birthday, today) - birthdayDistance(b.birthday, today)).slice(0, 3)

  function openLog(friend) {
    setLogFriend(friend)
    requestAnimationFrame(() => logDialog.current?.showModal())
  }

  function addFriend(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const interests = data.get('interests').split(',').map(item => item.trim()).filter(Boolean)
    const newFriend = {
      id: Date.now(), name,
      birthday: data.get('birthday'), metDate: data.get('metDate'),
      metStory: data.get('metStory'), interests,
      lastMet: data.get('metDate'), lastActivity: 'The day you first met.',
      note: data.get('note'), initials: name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase(), color: 'sage',
    }
    setFriends(current => [newFriend, ...current])
    addDialog.current.close()
    event.currentTarget.reset()
    setToast(`${name} was added to your circle`)
  }

  function logCatchup(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const date = data.get('date')
    const activity = data.get('activity').trim()
    const friendId = logFriend?.id ?? Number(data.get('friendId'))
    const targetFriend = friends.find(friend => friend.id === friendId)
    setFriends(current => current.map(friend => friend.id === friendId ? { ...friend, lastMet: date, lastActivity: activity } : friend))
    logDialog.current.close()
    setToast(`Catch-up with ${targetFriend.name.split(' ')[0]} saved`)
    event.currentTarget.reset()
    setLogFriend(null)
  }

  function updateFriend(updatedFriend) {
    setFriends(current => current.map(friend => friend.id === updatedFriend.id ? updatedFriend : friend))
    setSelected(updatedFriend)
    setToast(`${updatedFriend.name.split(' ')[0]}'s profile was updated`)
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <aside className="sidebar" aria-label="Primary navigation">
        <button className="brand" onClick={() => setView('today')} aria-label="Kin home"><span className="brand-mark"><span/><span/></span><span>Kin</span></button>
        <nav>
          <NavButton active={view === 'today'} icon="home" label="Today" onClick={() => setView('today')} />
          <NavButton active={view === 'people'} icon="people" label="People" onClick={() => setView('people')} count={friends.length} />
          <NavButton active={view === 'memories'} icon="memory" label="Memories" onClick={() => setView('memories')} />
        </nav>
        <div className="sidebar-footer">
          <div className="privacy-note"><span className="privacy-dot"/>Private to you</div>
          <button className="profile-chip" aria-label="Open your profile"><span className="mini-avatar">CH</span><span><strong>Charles</strong><small>Your circle</small></span><Icon name="chevron" size={16}/></button>
        </div>
      </aside>

      <header className="topbar">
        <div className="mobile-brand"><span className="brand-mark"><span/><span/></span><strong>Kin</strong></div>
        <div className="top-actions">
          <button className="icon-button theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}><Icon name={theme === 'light' ? 'moon' : 'sun'}/></button>
          <button className="primary-button compact" onClick={() => addDialog.current?.showModal()}><Icon name="plus" size={18}/> Add friend</button>
        </div>
      </header>

      <main id="main-content" className="main-content">
        {view === 'today' && <TodayView recommendations={recommendations} birthdays={upcomingBirthdays} friends={friends} today={today} onLog={openLog} onSelect={setSelected} onViewAll={() => setView('people')} />}
        {view === 'people' && <PeopleView friends={visibleFriends} today={today} search={search} setSearch={setSearch} onAdd={() => addDialog.current?.showModal()} onSelect={setSelected} />}
        {view === 'memories' && <MemoriesView friends={friends} today={today} onLog={openLog} />}
      </main>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <NavButton active={view === 'today'} icon="home" label="Today" onClick={() => setView('today')} />
        <NavButton active={view === 'people'} icon="people" label="People" onClick={() => setView('people')} />
        <NavButton active={view === 'memories'} icon="memory" label="Memories" onClick={() => setView('memories')} />
      </nav>

      {selected && <ProfileDrawer friend={selected} today={today} onClose={() => setSelected(null)} onLog={() => { setSelected(null); openLog(selected) }} onSave={updateFriend} />}
      <AddFriendDialog ref={addDialog} onSubmit={addFriend} />
      <LogDialog ref={logDialog} friend={logFriend} friends={friends} today={todayValue} onSubmit={logCatchup} />
      <div className={`toast ${toast ? 'toast-visible' : ''}`} role="status"><span className="toast-check"><Icon name="check" size={16}/></span>{toast}</div>
    </div>
  )
}

function NavButton({ active, icon, label, onClick, count }) {
  return <button className={`nav-button ${active ? 'active' : ''}`} onClick={onClick} aria-current={active ? 'page' : undefined}><Icon name={icon}/><span>{label}</span>{count !== undefined && <em>{count}</em>}</button>
}

function TodayView({ recommendations, birthdays, friends, today, onLog, onSelect, onViewAll }) {
  const lead = recommendations[0]
  return <div className="page page-today">
    <section className="page-heading reveal">
      <p className="eyebrow">{formatDate(today, { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}</p>
      <h1>Good morning, Charles.</h1>
      <p>A small nudge toward the people who matter.</p>
    </section>

    <section className="today-layout">
      <div className="feed-column">
        <div className="section-label reveal delay-1"><span><Icon name="spark" size={16}/>Thoughtful suggestion</span><small>Based on your circle</small></div>
        <article className="recommendation-feature reveal delay-2">
          <div className="recommendation-portrait" onClick={() => onSelect(lead.friend)} role="button" tabIndex="0" onKeyDown={e => e.key === 'Enter' && onSelect(lead.friend)}>
            <div className={`portrait-wash wash-${lead.friend.color}`}/>
            <Avatar friend={lead.friend} size="hero" />
            <div className="portrait-caption"><span>RECONNECT WITH</span><strong>{lead.friend.name}</strong><small>{formatRelative(lead.friend.lastMet, today)}</small></div>
          </div>
          <div className="recommendation-copy">
            <span className="soft-label">A good moment to reach out</span>
            <h2>{lead.activity[0]}</h2>
            <p className="activity-description">{lead.activity[1]}</p>
            <div className="why-list">
              <span>Why this suggestion</span>
              {lead.reasons.map(reason => <p key={reason}><i><Icon name="check" size={13}/></i>{reason}</p>)}
            </div>
            <div className="feature-actions">
              <button className="primary-button" onClick={() => onLog(lead.friend)}>Plan a catch-up</button>
              <button className="text-button" onClick={() => onSelect(lead.friend)}>View profile <Icon name="arrow" size={16}/></button>
            </div>
          </div>
        </article>

        <div className="next-up reveal delay-3">
          <div className="section-label"><span>Also worth a hello</span><button onClick={onViewAll}>See everyone</button></div>
          {recommendations.slice(1, 4).map(item => <button className="recommendation-row" key={item.friend.id} onClick={() => onSelect(item.friend)}>
            <Avatar friend={item.friend}/>
            <span className="row-person"><strong>{item.friend.name}</strong><small>{item.reasons[0]}</small></span>
            <span className="row-activity">{item.activity[0]}</span>
            <span className="round-arrow"><Icon name="arrow" size={17}/></span>
          </button>)}
        </div>
      </div>

      <aside className="glance-column reveal delay-3">
        <section className="glance-block">
          <div className="glance-heading"><span>YOUR CIRCLE</span><strong>{friends.length}</strong></div>
          <div className="avatar-stack">{friends.slice(0, 5).map(friend => <Avatar key={friend.id} friend={friend} size="small" />)}</div>
          <p>Three friends could use a little attention this week.</p>
        </section>
        <section className="birthday-block">
          <div className="section-label"><span>Coming up</span><Icon name="cake" size={18}/></div>
          {birthdays.map(friend => <button key={friend.id} className="birthday-row" onClick={() => onSelect(friend)}><Avatar friend={friend} size="tiny"/><span><strong>{friend.name}</strong><small>{formatDate(friend.birthday, { month: 'long', day: 'numeric' })}</small></span><em>{birthdayDistance(friend.birthday, today)}d</em></button>)}
        </section>
        <blockquote>“Friendship is attention, given over time.”<cite>Your weekly thought</cite></blockquote>
      </aside>
    </section>
  </div>
}

function PeopleView({ friends, today, search, setSearch, onAdd, onSelect }) {
  return <div className="page people-page">
    <section className="page-heading compact-heading reveal"><p className="eyebrow">YOUR PEOPLE</p><h1>The people you keep close.</h1><p>Details worth remembering, all in one thoughtful place.</p></section>
    <div className="people-tools reveal delay-1">
      <label className="search-field"><span className="sr-only">Search people</span><Icon name="search" size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or interest"/></label>
      <button className="secondary-button" onClick={onAdd}><Icon name="plus" size={18}/>New profile</button>
    </div>
    <div className="people-list reveal delay-2">
      {friends.length ? friends.map(friend => <button className="person-card" key={friend.id} onClick={() => onSelect(friend)}>
        <Avatar friend={friend} size="large"/>
        <span className="person-main"><strong>{friend.name}</strong><small>Friends since {parseDateOnly(friend.metDate).getFullYear()}</small></span>
        <span className="interest-list">{friend.interests.slice(0, 2).map(interest => <em key={interest}>{interest}</em>)}</span>
        <span className="last-seen"><small>LAST SAW</small><strong>{formatRelative(friend.lastMet, today)}</strong></span>
        <span className="round-arrow"><Icon name="arrow" size={17}/></span>
      </button>) : <div className="empty-state"><span className="empty-mark"><Icon name="search"/></span><h2>No one found</h2><p>Try another name or interest.</p></div>}
    </div>
  </div>
}

function MemoriesView({ friends, today, onLog }) {
  const ordered = [...friends].sort((a, b) => calendarDay(parseDateOnly(b.lastMet)) - calendarDay(parseDateOnly(a.lastMet)))
  return <div className="page memories-page">
    <section className="page-heading compact-heading reveal"><p className="eyebrow">SHARED TIME</p><h1>Moments worth keeping.</h1><p>A quiet record of the last time you were together.</p></section>
    <button className="log-callout reveal delay-1" onClick={() => onLog(null)}><span className="log-icon"><Icon name="plus"/></span><span><strong>Log a recent catch-up</strong><small>Choose a friend and capture what you did.</small></span><Icon name="arrow"/></button>
    <section className="timeline reveal delay-2">
      {ordered.map((friend, index) => <article className="memory-item" key={friend.id}>
        <div className="timeline-date"><strong>{formatDate(friend.lastMet, { day: '2-digit' })}</strong><span>{formatDate(friend.lastMet, { month: 'short' }).toUpperCase()}</span></div>
        <div className="timeline-line"><i/>{index < ordered.length - 1 && <span/>}</div>
        <div className="memory-content"><div className="memory-person"><Avatar friend={friend} size="tiny"/><strong>{friend.name}</strong><small>{formatRelative(friend.lastMet, today)}</small></div><p>{friend.lastActivity}</p><button onClick={() => onLog(friend)}>Add another memory <Icon name="arrow" size={14}/></button></div>
      </article>)}
    </section>
  </div>
}

function ProfileDrawer({ friend, today, onClose, onLog, onSave }) {
  const [isEditing, setIsEditing] = useState(false)

  function saveProfile(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const interests = data.get('interests').split(',').map(item => item.trim()).filter(Boolean)
    onSave({
      ...friend,
      name,
      birthday: data.get('birthday'),
      metDate: data.get('metDate'),
      metStory: data.get('metStory').trim(),
      interests,
      note: data.get('note').trim(),
      initials: name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase(),
    })
    setIsEditing(false)
  }

  return <div className="drawer-layer" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <aside className="profile-drawer" role="dialog" aria-modal="true" aria-labelledby="profile-name">
      <button className="icon-button drawer-close" onClick={onClose} aria-label="Close profile"><Icon name="close"/></button>
      <div className={`profile-hero wash-${friend.color}`}><Avatar friend={friend} size="hero"/><p>Friends since {parseDateOnly(friend.metDate).getFullYear()}</p></div>
      <div className="profile-body">
        <p className="eyebrow">FRIEND PROFILE</p><h2 id="profile-name">{friend.name}</h2>
        {!isEditing ? <>
          <div className="profile-meta"><span><Icon name="cake" size={17}/>{formatDate(friend.birthday, { month: 'long', day: 'numeric' })}</span><span><Icon name="calendar" size={17}/>Last saw {formatRelative(friend.lastMet, today).toLowerCase()}</span></div>
          <div className="profile-actions"><button className="primary-button" onClick={onLog}><Icon name="plus" size={17}/>Log catch-up</button><button className="secondary-button" onClick={() => setIsEditing(true)}><Icon name="edit" size={16}/>Edit profile</button></div>
          <section className="profile-section"><span className="profile-label">HOW YOU MET</span><p>{friend.metStory}</p><small>{formatDate(friend.metDate)}</small></section>
          <section className="profile-section"><span className="profile-label">INTERESTS &amp; HOBBIES</span><div className="profile-tags">{friend.interests.map(item => <span key={item}>{item}</span>)}</div></section>
          <section className="profile-section note-section"><span className="profile-label"><Icon name="note" size={15}/>REMEMBER</span><p>{friend.note || 'Nothing noted yet.'}</p></section>
          <section className="profile-section"><span className="profile-label">LAST TIME TOGETHER</span><p>{friend.lastActivity}</p><small>{formatDate(friend.lastMet)}</small></section>
        </> : <form className="profile-edit-form" onSubmit={saveProfile}>
          <p className="edit-intro">Keep the details that help you show up thoughtfully.</p>
          <div className="form-grid">
            <label className="field field-wide"><span>Name</span><input name="name" required defaultValue={friend.name} autoFocus /></label>
            <label className="field"><span>Birthday</span><input name="birthday" type="date" required defaultValue={friend.birthday} /></label>
            <label className="field"><span>When you met</span><input name="metDate" type="date" required defaultValue={friend.metDate} /></label>
            <label className="field field-wide"><span>How you first met</span><textarea name="metStory" required defaultValue={friend.metStory} rows="4" /></label>
            <label className="field field-wide"><span>Interests &amp; hobbies</span><input name="interests" required defaultValue={friend.interests.join(', ')} /><small>Separate interests with commas</small></label>
            <label className="field field-wide"><span>Something to remember <em>Optional</em></span><textarea name="note" defaultValue={friend.note} rows="3" /></label>
          </div>
          <div className="profile-edit-actions"><button type="button" className="text-button" onClick={() => setIsEditing(false)}>Cancel</button><button className="primary-button"><Icon name="check" size={16}/>Save changes</button></div>
        </form>}
      </div>
    </aside>
  </div>
}

function AddFriendDialog({ ref, onSubmit }) {
  return <dialog ref={ref} className="form-dialog" onClick={e => e.target === e.currentTarget && e.currentTarget.close()}>
    <form onSubmit={onSubmit}>
      <div className="dialog-header"><div><p className="eyebrow">NEW CONNECTION</p><h2>Add a friend</h2><p>Start with what feels useful. You can add more later.</p></div><button type="button" className="icon-button" onClick={() => ref.current.close()} aria-label="Close"><Icon name="close"/></button></div>
      <div className="form-grid">
        <label className="field field-wide"><span>Name</span><input name="name" required placeholder="Full name" autoFocus /></label>
        <label className="field"><span>Birthday</span><input name="birthday" type="date" required /></label>
        <label className="field"><span>When you met</span><input name="metDate" type="date" required /></label>
        <label className="field field-wide"><span>How you first met</span><textarea name="metStory" required placeholder="A quick memory of where it all began…" rows="3" /></label>
        <label className="field field-wide"><span>Interests & hobbies</span><input name="interests" required placeholder="Hiking, films, cooking" /><small>Separate interests with commas</small></label>
        <label className="field field-wide"><span>Something to remember <em>Optional</em></span><textarea name="note" placeholder="A life update, preference, or conversation to revisit…" rows="2" /></label>
      </div>
      <div className="dialog-actions"><button type="button" className="text-button" onClick={() => ref.current.close()}>Cancel</button><button className="primary-button">Add to my circle</button></div>
    </form>
  </dialog>
}

function LogDialog({ ref, friend, friends, today, onSubmit }) {
  return <dialog ref={ref} className="form-dialog small-dialog" onClick={e => e.target === e.currentTarget && e.currentTarget.close()}>
    <form onSubmit={onSubmit}>
      <div className="dialog-header"><div><p className="eyebrow">SHARED TIME</p><h2>Log a catch-up</h2><p>{friend ? `What did you and ${friend.name.split(' ')[0]} get up to?` : 'Capture a recent moment.'}</p></div><button type="button" className="icon-button" onClick={() => ref.current.close()} aria-label="Close"><Icon name="close"/></button></div>
      <div className="form-grid single-column">
        {!friend && <label className="field"><span>Friend</span><select name="friendId" required defaultValue=""><option value="" disabled>Choose someone</option>{friends.map(person => <option value={person.id} key={person.id}>{person.name}</option>)}</select></label>}
        <label className="field"><span>When</span><input key={today} name="date" type="date" max={today} defaultValue={today} required /></label>
        <label className="field"><span>What you did</span><textarea name="activity" rows="4" required placeholder="Coffee at Devoción, then a walk through the park…" /></label>
      </div>
      <div className="dialog-actions"><button type="button" className="text-button" onClick={() => ref.current.close()}>Cancel</button><button className="primary-button">Save memory</button></div>
    </form>
  </dialog>
}

export default App
