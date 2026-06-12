import { useState } from 'react';

const RAW_NOTIFICATIONS = [
  // TODAY
  {
    id: 1,
    group: 'TODAY',
    category: 'Alerts',
    icon: '🔴',
    iconBg: '#fee2e2',
    title: 'Budget Alert',
    desc: 'Food budget is 84% used — ₹3,360 remaining',
    time: '2h ago',
    read: false,
  },
  {
    id: 2,
    group: 'TODAY',
    category: 'Goals',
    icon: '🟡',
    iconBg: '#fef3c7',
    title: 'Goal Milestone',
    desc: 'Emergency Fund reached 69%! ₹55,000 more to go',
    time: '5h ago',
    read: false,
  },
  {
    id: 3,
    group: 'TODAY',
    category: 'Investments',
    icon: '🟣',
    iconBg: '#ede9fe',
    title: 'Investment Update',
    desc: 'Your SBI Small Cap SIP of ₹3,000 was processed successfully',
    time: '8h ago',
    read: false,
  },
  {
    id: 4,
    group: 'TODAY',
    category: 'Tips',
    icon: '🔵',
    iconBg: '#dbeafe',
    title: 'Financial Tip',
    desc: 'Did you know? Switching to ELSS from FD can save ₹18,000 in taxes',
    time: '10h ago',
    read: true,
  },

  // YESTERDAY
  {
    id: 5,
    group: 'YESTERDAY',
    category: 'Goals',
    icon: '🟢',
    iconBg: '#d1fae5',
    title: 'Goal Update',
    desc: 'You added ₹5,000 to Europe Trip goal',
    time: '1d ago',
    read: true,
  },
  {
    id: 6,
    group: 'YESTERDAY',
    category: 'Alerts',
    icon: '🔴',
    iconBg: '#fee2e2',
    title: 'Insurance Alert',
    desc: 'Vehicle insurance expiring in 12 days — Renew now',
    time: '1d ago',
    read: false,
  },
  {
    id: 7,
    group: 'YESTERDAY',
    category: 'Tips',
    icon: '🟡',
    iconBg: '#fef3c7',
    title: 'Spending Insight',
    desc: 'Your dining spend was 40% higher on weekends last month',
    time: '1d ago',
    read: false,
  },

  // THIS WEEK
  {
    id: 8,
    group: 'THIS WEEK',
    category: 'Investments',
    icon: '🟣',
    iconBg: '#ede9fe',
    title: 'SIP Processed',
    desc: 'Axis Bluechip SIP of ₹2,000 was processed',
    time: '2d ago',
    read: true,
  },
  {
    id: 9,
    group: 'THIS WEEK',
    category: 'Tips',
    icon: '🔵',
    iconBg: '#dbeafe',
    title: 'Tax Tip',
    desc: 'FY end approaching — last chance to invest under 80C',
    time: '3d ago',
    read: true,
  },
  {
    id: 10,
    group: 'THIS WEEK',
    category: 'Goals',
    icon: '🟢',
    iconBg: '#d1fae5',
    title: 'Shared Goal',
    desc: 'Priya contributed ₹2,500 to your Vacation goal',
    time: '4d ago',
    read: true,
  },
  {
    id: 11,
    group: 'THIS WEEK',
    category: 'Goals',
    icon: '🟡',
    iconBg: '#fef3c7',
    title: 'Community Milestone',
    desc: '1,000 users hit their savings target this week!',
    time: '5d ago',
    read: true,
  },
  {
    id: 12,
    group: 'THIS WEEK',
    category: 'Alerts',
    icon: '🔴',
    iconBg: '#fee2e2',
    title: 'Budget Reset',
    desc: 'Monthly budget reset. New cycle started',
    time: '6d ago',
    read: true,
  },
];

const FILTER_TABS = ['All', 'Alerts', 'Goals', 'Investments', 'Tips'];
const GROUPS = ['TODAY', 'YESTERDAY', 'THIS WEEK'];

export default function Notifications({ setActivePage }) {
  const [notifications, setNotifications] = useState(RAW_NOTIFICATIONS);
  const [activeFilter, setActiveFilter] = useState('All');

  const unreadCount = notifications.filter(n => !n.read).length;

  function markRead(id) {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }

  function markAllRead() {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }

  const filtered =
    activeFilter === 'All'
      ? notifications
      : notifications.filter(n => n.category === activeFilter);

  return (
    <div className="col gap-16">

      {/* Header */}
      <div className="row-between">
        <span className="t2 bold">Notifications</span>
        <div className="row gap-8" style={{ alignItems: 'center' }}>
          {unreadCount > 0 && (
            <span
              className="pill"
              style={{
                background: '#ef4444',
                color: '#fff',
                fontSize: 12,
                fontWeight: 600,
                padding: '2px 10px',
                borderRadius: 20,
              }}
            >
              {unreadCount} unread
            </span>
          )}
          <button className="btn btn-outline btn-sm" onClick={markAllRead}>
            Mark all read
          </button>
        </div>
      </div>

      {/* Filter chips */}
      <div className="chip-row">
        {FILTER_TABS.map(f => (
          <button
            key={f}
            className={activeFilter === f ? 'chip on' : 'chip'}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grouped notifications */}
      <div className="col gap-16">
        {GROUPS.map(group => {
          const groupItems = filtered.filter(n => n.group === group);
          if (groupItems.length === 0) return null;
          return (
            <div key={group} className="col gap-8">
              <span
                className="xs bold"
                style={{
                  color: '#9ca3af',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  paddingBottom: 4,
                  borderBottom: '1px solid #f3f4f6',
                }}
              >
                {group}
              </span>
              {groupItems.map(n => (
                <div
                  key={n.id}
                  className={n.read ? 'notif' : 'notif unread'}
                  onClick={() => !n.read && markRead(n.id)}
                  style={{ cursor: n.read ? 'default' : 'pointer' }}
                >
                  <div
                    className="notif-ico"
                    style={{ background: n.iconBg }}
                  >
                    {n.icon}
                  </div>
                  <div className="notif-body">
                    <div className="notif-title row gap-8" style={{ alignItems: 'center' }}>
                      {n.title}
                      {!n.read && <span className="unread-dot" />}
                    </div>
                    <div className="notif-desc">{n.desc}</div>
                    <div className="notif-time">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div
            className="card sh"
            style={{ textAlign: 'center', padding: '40px 24px', color: '#9ca3af' }}
          >
            <div className="sm">No notifications in this category.</div>
          </div>
        )}
      </div>

    </div>
  );
}
