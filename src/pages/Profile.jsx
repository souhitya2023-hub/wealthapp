import { useState } from 'react';
import { Eye, EyeOff, User, Shield, Bell, CreditCard } from 'lucide-react';

const TABS = [
  { key: 'personal', label: 'Personal Info' },
  { key: 'security', label: 'Security' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'linked', label: 'Linked Accounts' },
];

// ─── Personal Info Tab ────────────────────────────────────────────────────────

function PersonalTab() {
  const [showPAN, setShowPAN] = useState(false);

  return (
    <div className="col gap-16">

      {/* Profile header card */}
      <div className="card sh col gap-8" style={{ alignItems: 'center', padding: '28px 24px' }}>
        <div
          className="ava"
          style={{
            width: 60,
            height: 60,
            fontSize: 24,
          }}
        >
          NK
        </div>
        <span className="t2 bold">Nikhil Kumar</span>
        <span
          className="pill btn-accent"
          style={{ fontSize: 12, padding: '3px 14px', borderRadius: 20 }}
        >
          Premium Member
        </span>
        <span className="xs" style={{ color: '#9ca3af' }}>Member since Jan 2023</span>
      </div>

      {/* Edit form card */}
      <div className="card sh col gap-16">
        <span className="t3 bold" style={{ marginBottom: 0 }}>Edit Profile</span>

        <div className="g2">
          <div className="field">
            <label className="xs bold" style={{ color: '#6b7280' }}>Full Name</label>
            <input className="input" defaultValue="Nikhil Kumar" />
          </div>

          <div className="field">
            <label className="xs bold" style={{ color: '#6b7280' }}>Email</label>
            <input className="input" type="email" defaultValue="nikhil.kumar@intellimation.ai" />
          </div>

          <div className="field">
            <label className="xs bold" style={{ color: '#6b7280' }}>Phone</label>
            <input className="input" defaultValue="+91 98765 43210" />
          </div>

          <div className="field">
            <label className="xs bold" style={{ color: '#6b7280' }}>Date of Birth</label>
            <input className="input" defaultValue="15 March 1990" />
          </div>

          <div className="field">
            <label className="xs bold" style={{ color: '#6b7280' }}>Occupation</label>
            <input className="input" defaultValue="Software Engineer" />
          </div>

          <div className="field" style={{ gridColumn: 'span 2' }}>
            <label className="xs bold" style={{ color: '#6b7280' }}>PAN</label>
            <div className="row gap-8" style={{ alignItems: 'center' }}>
              <input
                className="input"
                style={{ flex: 1 }}
                value={showPAN ? 'ABCXXX3456F' : 'XXXXXX3456F'}
                readOnly
              />
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setShowPAN(s => !s)}
                type="button"
              >
                {showPAN ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
        </div>

        <button className="btn btn-accent" style={{ alignSelf: 'flex-start' }}>
          Save Changes
        </button>
      </div>

    </div>
  );
}

// ─── Security Tab ─────────────────────────────────────────────────────────────

function SecurityTab() {
  const [twoFA, setTwoFA] = useState(true);

  return (
    <div className="col gap-16">

      {/* Two-Factor Authentication */}
      <div className="card sh col gap-12">
        <span className="t3 bold">Two-Factor Authentication</span>
        <div
          className="toggle-row"
          style={{ cursor: 'pointer' }}
          onClick={() => setTwoFA(s => !s)}
        >
          <div className="toggle-info">
            <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>
              Two-Factor Authentication
            </h4>
            <p style={{ margin: '4px 0 0 0', fontSize: 13, color: '#6b7280' }}>
              Add an extra layer of security to your account with 2FA
            </p>
          </div>
          <div className={twoFA ? 'toggle-switch on' : 'toggle-switch off'}>
            <div className="toggle-knob" />
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="card sh col gap-16">
        <span className="t3 bold">Change Password</span>
        <div className="field">
          <label className="xs bold" style={{ color: '#6b7280' }}>Current Password</label>
          <input className="input" type="password" placeholder="Enter current password" />
        </div>
        <div className="field">
          <label className="xs bold" style={{ color: '#6b7280' }}>New Password</label>
          <input className="input" type="password" placeholder="Enter new password" />
        </div>
        <div className="field">
          <label className="xs bold" style={{ color: '#6b7280' }}>Confirm New Password</label>
          <input className="input" type="password" placeholder="Confirm new password" />
        </div>
        <button className="btn btn-accent" style={{ alignSelf: 'flex-start' }}>
          Update Password
        </button>
      </div>

      {/* Active Sessions */}
      <div className="card sh col gap-12">
        <span className="t3 bold">Active Sessions</span>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>Device</th>
                <th>Browser</th>
                <th>Last Active</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>MacBook Pro</td>
                <td>Chrome 120</td>
                <td>Just now</td>
                <td>
                  <button className="btn btn-ghost btn-xs" style={{ color: '#9ca3af', cursor: 'default' }}>
                    Current
                  </button>
                </td>
              </tr>
              <tr>
                <td>iPhone 14</td>
                <td>Safari</td>
                <td>2 days ago</td>
                <td>
                  <button className="btn btn-ghost btn-xs" style={{ color: '#ef4444' }}>
                    Revoke
                  </button>
                </td>
              </tr>
              <tr>
                <td>Windows PC</td>
                <td>Edge</td>
                <td>5 days ago</td>
                <td>
                  <button className="btn btn-ghost btn-xs" style={{ color: '#ef4444' }}>
                    Revoke
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

// ─── Notifications Settings Tab ───────────────────────────────────────────────

const NOTIF_SETTINGS_CONFIG = [
  {
    key: 'emailAlerts',
    title: 'Email Alerts',
    desc: 'Receive alerts and updates via email',
  },
  {
    key: 'pushNotifs',
    title: 'Push Notifications',
    desc: 'Get real-time notifications on your device',
  },
  {
    key: 'smsAlerts',
    title: 'SMS Alerts',
    desc: 'Critical alerts sent to your phone',
  },
  {
    key: 'weeklyReport',
    title: 'Weekly Report',
    desc: 'Weekly summary of your finances every Monday',
  },
  {
    key: 'marketAlerts',
    title: 'Market Alerts',
    desc: 'Alerts when markets move significantly',
  },
  {
    key: 'goalReminders',
    title: 'Goal Reminders',
    desc: 'Reminders to contribute to your savings goals',
  },
];

function NotificationsTab() {
  const [notifSettings, setNotifSettings] = useState({
    emailAlerts: true,
    pushNotifs: true,
    smsAlerts: true,
    weeklyReport: true,
    marketAlerts: true,
    goalReminders: true,
  });

  function toggleSetting(key) {
    setNotifSettings(prev => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="card sh col gap-4">
      <span className="t3 bold mb-16">Notification Preferences</span>
      {NOTIF_SETTINGS_CONFIG.map(({ key, title, desc }) => (
        <div
          key={key}
          className="toggle-row"
          style={{ cursor: 'pointer', paddingTop: 10, paddingBottom: 10, borderBottom: '1px solid #f3f4f6' }}
          onClick={() => toggleSetting(key)}
        >
          <div className="toggle-info">
            <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{title}</h4>
            <p style={{ margin: '3px 0 0 0', fontSize: 13, color: '#6b7280' }}>{desc}</p>
          </div>
          <div className={notifSettings[key] ? 'toggle-switch on' : 'toggle-switch off'}>
            <div className="toggle-knob" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Linked Accounts Tab ──────────────────────────────────────────────────────

function LinkedAccountsTab() {
  return (
    <div className="col gap-16">

      {/* Bank Accounts */}
      <div className="card sh col gap-12">
        <span className="t3 bold">Bank Accounts</span>

        {/* HDFC */}
        <div className="row row-between" style={{ alignItems: 'center', padding: '8px 0' }}>
          <div className="row gap-12" style={{ alignItems: 'center' }}>
            <div
              style={{
                background: '#004C8F',
                color: '#fff',
                width: 40,
                height: 40,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 16,
                flexShrink: 0,
              }}
            >
              H
            </div>
            <div className="col gap-4">
              <span className="bold" style={{ fontSize: 14 }}>HDFC Bank</span>
              <span className="sm" style={{ color: '#9ca3af' }}>Savings •• 1234</span>
            </div>
          </div>
          <div className="row gap-8" style={{ alignItems: 'center' }}>
            <span
              className="pill"
              style={{
                background: '#d1fae5',
                color: '#059669',
                fontSize: 12,
                fontWeight: 600,
                padding: '2px 10px',
                borderRadius: 20,
              }}
            >
              Active
            </span>
            <button className="btn btn-ghost btn-xs">Remove</button>
          </div>
        </div>

        {/* SBI */}
        <div className="row row-between" style={{ alignItems: 'center', padding: '8px 0' }}>
          <div className="row gap-12" style={{ alignItems: 'center' }}>
            <div
              style={{
                background: '#2563eb',
                color: '#fff',
                width: 40,
                height: 40,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 16,
                flexShrink: 0,
              }}
            >
              S
            </div>
            <div className="col gap-4">
              <span className="bold" style={{ fontSize: 14 }}>SBI Bank</span>
              <span className="sm" style={{ color: '#9ca3af' }}>Savings •• 5678</span>
            </div>
          </div>
          <div className="row gap-8" style={{ alignItems: 'center' }}>
            <span
              className="pill"
              style={{
                background: '#d1fae5',
                color: '#059669',
                fontSize: 12,
                fontWeight: 600,
                padding: '2px 10px',
                borderRadius: 20,
              }}
            >
              Active
            </span>
            <button className="btn btn-ghost btn-xs">Remove</button>
          </div>
        </div>

        <button className="btn btn-outline w100 mb-16">
          + Connect Bank Account
        </button>
      </div>

      {/* Payment Apps */}
      <div className="card sh col gap-12">
        <span className="t3 bold">Payment Apps</span>

        {/* GPay */}
        <div className="row row-between" style={{ alignItems: 'center', padding: '8px 0' }}>
          <div className="row gap-12" style={{ alignItems: 'center' }}>
            <div
              style={{
                background: '#4285F4',
                color: '#fff',
                width: 40,
                height: 40,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 16,
                flexShrink: 0,
              }}
            >
              G
            </div>
            <span className="bold" style={{ fontSize: 14 }}>Google Pay</span>
          </div>
          <span
            className="pill"
            style={{
              background: '#d1fae5',
              color: '#059669',
              fontSize: 12,
              fontWeight: 600,
              padding: '2px 10px',
              borderRadius: 20,
            }}
          >
            Linked
          </span>
        </div>

        {/* PhonePe */}
        <div className="row row-between" style={{ alignItems: 'center', padding: '8px 0' }}>
          <div className="row gap-12" style={{ alignItems: 'center' }}>
            <div
              style={{
                background: '#5f259f',
                color: '#fff',
                width: 40,
                height: 40,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 16,
                flexShrink: 0,
              }}
            >
              P
            </div>
            <span className="bold" style={{ fontSize: 14 }}>PhonePe</span>
          </div>
          <button className="btn btn-outline btn-sm">Link Account</button>
        </div>

      </div>

    </div>
  );
}

// ─── Root Component ───────────────────────────────────────────────────────────

export default function Profile({ setActivePage }) {
  const [activeTab, setActiveTab] = useState('personal');

  return (
    <div className="col gap-16">

      {/* Tabs */}
      <div className="tabs">
        {TABS.map(t => (
          <button
            key={t.key}
            className={activeTab === t.key ? 'tab on' : 'tab'}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'personal' && <PersonalTab />}
      {activeTab === 'security' && <SecurityTab />}
      {activeTab === 'notifications' && <NotificationsTab />}
      {activeTab === 'linked' && <LinkedAccountsTab />}

    </div>
  );
}
