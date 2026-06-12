import { useState } from 'react'
import { Search, Bell } from 'lucide-react'

export default function Header({ title, setActivePage }) {
  const [search, setSearch] = useState('')

  return (
    <div className="topbar">
      <span className="tb-title">{title}</span>

      <div className="topbar-right">
        <div className="search-wrap">
          <Search className="search-icon" size={15} />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          className="tb-icon-btn"
          onClick={() => setActivePage('notifications')}
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="tb-notif-dot" />
        </button>

        <div className="ava" style={{ width: 34, height: 34 }}>NK</div>
      </div>
    </div>
  )
}
