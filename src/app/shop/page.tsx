'use client'

import { useEffect, useState } from 'react'
import { usePets } from '@/context/PetContext'
import { PRICE_COMPARISONS, MONEY_SAVING_TIPS, type ProductPrices } from '@/data/stores'
import { PageHeader, Card } from '@/components/ui'

function cheapest(p: ProductPrices) {
  return p.prices.reduce((min, x) => (x.price < min.price ? x : min), p.prices[0])
}

export default function Shop() {
  const { activePet } = usePets()
  const [filter, setFilter] = useState<'all' | 'dog' | 'cat'>('all')

  // Once the active pet loads (from localStorage on the client), default the
  // filter to that pet's species for convenience.
  useEffect(() => {
    if (activePet) setFilter(activePet.species)
  }, [activePet])

  const list = PRICE_COMPARISONS.filter((p) => filter === 'all' || p.species === filter)

  return (
    <div>
      <PageHeader
        title="Where to buy affordable food"
        icon="🛒"
        subtitle="Compare prices across stores, spot deals, and stretch your budget."
      />

      <div className="range-tabs">
        {(['all', 'dog', 'cat'] as const).map((f) => (
          <button key={f} className={`range-tab${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f === 'dog' ? 'Dog food' : 'Cat food'}
          </button>
        ))}
      </div>

      {list.map((p) => {
        const best = cheapest(p)
        return (
          <Card key={p.product}>
            <div className="shop-head">
              <h2>{p.product}</h2>
              <span className="muted">{p.sizeLabel}</span>
            </div>
            <table className="data-table price-table">
              <thead>
                <tr><th>Store</th><th>Type</th><th>Price</th><th>Deal</th><th></th></tr>
              </thead>
              <tbody>
                {[...p.prices].sort((a, b) => a.price - b.price).map((s) => (
                  <tr key={s.store} className={s.price === best.price ? 'best-price' : ''}>
                    <td>{s.store}{s.price === best.price && <span className="badge tier-1 sm">Cheapest</span>}</td>
                    <td>{s.online ? 'Online' : 'In-store'}</td>
                    <td><b>${s.price.toFixed(2)}</b> <span className="muted">/ {s.unit}</span></td>
                    <td>{s.deal ?? '—'}</td>
                    <td>{s.url ? <a href={s.url} target="_blank" rel="noreferrer" className="btn ghost sm">Visit</a> : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )
      })}

      <Card>
        <h2>💡 Ways to spend less</h2>
        <ul className="tips-list">
          {MONEY_SAVING_TIPS.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
        <p className="disclaimer-inline">
          Prices are illustrative samples for comparison and change frequently — confirm the current price on the
          retailer's site before buying.
        </p>
      </Card>
    </div>
  )
}
