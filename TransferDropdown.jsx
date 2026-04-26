import React, { useState } from 'react'
import { Search, MessageCircle } from 'lucide-react'
import { useContacts } from '../../hooks'
import { Avatar, Badge, Spinner } from '../ui'

export default function ContactsPage() {
  const [page, setPage] = useState(1)
  const [q, setQ]       = useState('')
  const [debouncedQ, setDebouncedQ] = useState('')
  const timer = React.useRef()

  const { data: contacts = [], isLoading } = useContacts(page, debouncedQ)

  const handleSearch = (v) => {
    setQ(v)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => { setDebouncedQ(v); setPage(1) }, 400)
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        padding: '14px 20px', borderBottom: '1px solid var(--border)',
        background: 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700 }}>Contacts</div>
        <div style={{ position: 'relative' }}>
          <Search size={13} style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)' }} />
          <input value={q} onChange={e => handleSearch(e.target.value)}
            placeholder="Search contacts..."
            style={{
              background: 'var(--bg3)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '7px 12px 7px 28px', color: 'var(--text)',
              fontSize: 13, fontFamily: 'var(--font)', outline: 'none', width: 220,
            }}
            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </div>
      </div>

      {/* Table */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Name', 'Phone', 'Email', 'Location', 'Conversations'].map(h => (
                  <th key={h} style={{
                    textAlign: 'left', padding: '10px 14px',
                    fontSize: 11, fontWeight: 600, color: 'var(--text3)',
                    textTransform: 'uppercase', letterSpacing: '0.6px',
                    borderBottom: '1px solid var(--border)',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr><td colSpan={5} style={{ padding: 32, textAlign: 'center' }}><Spinner /></td></tr>
              )}
              {!isLoading && !contacts.length && (
                <tr><td colSpan={5} style={{ padding: '24px', textAlign: 'center', color: 'var(--text3)', fontSize: 13 }}>
                  No contacts found
                </td></tr>
              )}
              {contacts.map(c => (
                <tr key={c.id}
                  style={{ borderBottom: '1px solid var(--border)', transition: 'background .12s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Avatar name={c.name} size={28} />
                      <span style={{ fontWeight: 500, fontSize: 13 }}>{c.name || '—'}</span>
                    </div>
                  </td>
                  <td style={{ padding: '10px 14px', color: 'var(--text2)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>{c.phone_number || '—'}</td>
                  <td style={{ padding: '10px 14px', color: 'var(--text2)', fontSize: 13 }}>{c.email || '—'}</td>
                  <td style={{ padding: '10px 14px', color: 'var(--text2)', fontSize: 13 }}>{c.location || '—'}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <Badge variant="blue">{c.conversations_count || 0}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 14 }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page <= 1} style={pgBtnStyle(page <= 1)}>← Prev</button>
          <span style={{ padding: '7px 14px', fontSize: 13, color: 'var(--text2)' }}>Page {page}</span>
          <button onClick={() => setPage(p => p + 1)} disabled={contacts.length < 25} style={pgBtnStyle(contacts.length < 25)}>Next →</button>
        </div>
      </div>
    </div>
  )
}

const pgBtnStyle = (disabled) => ({
  padding: '7px 14px', background: 'transparent',
  border: '1px solid var(--border2)', borderRadius: 8,
  color: disabled ? 'var(--text3)' : 'var(--text2)',
  fontSize: 13, cursor: disabled ? 'not-allowed' : 'pointer',
  fontFamily: 'var(--font)', opacity: disabled ? 0.4 : 1, transition: 'all .15s',
})
