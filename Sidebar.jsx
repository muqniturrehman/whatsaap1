import React from 'react'
import { RefreshCw } from 'lucide-react'
import { useReports } from '../../hooks'
import { Avatar, Badge, Spinner, Button } from '../ui'
import { useQueryClient } from '@tanstack/react-query'

export default function ReportsPage() {
  const { data, isLoading } = useReports()
  const qc = useQueryClient()
  const ov = data?.overview || {}
  const agents = ov.agents || []

  const stats = [
    { label: 'Open', value: ov.open_conversations_count ?? '—', color: 'var(--green)' },
    { label: 'Pending', value: ov.pending_conversations_count ?? '—', color: 'var(--amber)' },
    { label: 'Unattended', value: ov.unattended_conversations_count ?? '—', color: 'var(--red)' },
    { label: 'Agents Online', value: ov.agents_online ?? '—', color: 'var(--accent)' },
  ]

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{
        padding: '14px 20px', borderBottom: '1px solid var(--border)',
        background: 'var(--bg2)', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', flexShrink: 0,
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700 }}>Reports & Analytics</div>
        <Button variant="secondary" onClick={() => qc.invalidateQueries({ queryKey: ['reports'] })}>
          <RefreshCw size={13} /> Refresh
        </Button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
        {isLoading && <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}><Spinner /></div>}

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, padding: 16 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: s.color, marginBottom: 4 }}>
                {isLoading ? '—' : s.value}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Agent performance */}
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', marginBottom: 16 }}>
          <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 14, fontWeight: 600 }}>
            Agent Performance
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Agent', 'Open', 'Resolved', 'Avg Response'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 14px', fontSize: 11, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.6px', borderBottom: '1px solid var(--border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {!agents.length && (
                <tr><td colSpan={4} style={{ padding: '24px', textAlign: 'center', color: 'var(--text3)', fontSize: 13 }}>No agent data</td></tr>
              )}
              {agents.map((a, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Avatar name={a.name} size={24} />
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{a.name || '—'}</span>
                    </div>
                  </td>
                  <td style={{ padding: '10px 14px' }}><Badge variant="blue">{a.open ?? 0}</Badge></td>
                  <td style={{ padding: '10px 14px' }}><Badge variant="open">{a.resolved ?? 0}</Badge></td>
                  <td style={{ padding: '10px 14px', color: 'var(--text2)', fontSize: 13 }}>
                    {a.avg_first_response_time ? Math.round(a.avg_first_response_time / 60) + 'm' : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals overview */}
        {ov.account && (
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Account Totals</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {[
                { label: 'Total Open',     value: ov.account.open     ?? '—' },
                { label: 'Total Resolved', value: ov.account.resolved ?? '—' },
                { label: 'Total Pending',  value: ov.account.pending  ?? '—' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 4 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
