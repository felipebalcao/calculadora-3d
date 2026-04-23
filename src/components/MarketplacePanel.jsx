const fmt = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v || 0)

const platforms = [
  {
    key: 'mlClassico',
    name: 'Mercado Livre',
    badge: 'Clássico',
    badgeColor: 'bg-yellow-500/20 text-yellow-400',
    border: 'border-yellow-500/20',
    bg: 'bg-yellow-500/5',
    nameColor: 'text-yellow-400',
    detail: '11% + R$ 6,00 fixo',
    icon: '🛒',
  },
  {
    key: 'mlPremium',
    name: 'Mercado Livre',
    badge: 'Premium',
    badgeColor: 'bg-orange-500/20 text-orange-400',
    border: 'border-orange-500/20',
    bg: 'bg-orange-500/5',
    nameColor: 'text-orange-400',
    detail: '16% + R$ 6,00 fixo · frete grátis',
    icon: '⭐',
  },
  {
    key: 'shopee',
    name: 'Shopee',
    badge: 'Padrão',
    badgeColor: 'bg-amber-500/20 text-amber-400',
    border: 'border-amber-500/20',
    bg: 'bg-amber-500/5',
    nameColor: 'text-amber-400',
    detail: '14% + 6% frete + R$ 4,00 fixo',
    icon: '🛍️',
  },
]

export function MarketplacePanel({ marketplace, kitMode = false, margin = 0 }) {
  return (
    <div className="space-y-1.5">
      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">
        Preço por plataforma {kitMode && <span className="text-orange-400">(kit)</span>}
      </p>
      {platforms.map(({ key, name, badge, badgeColor, border, bg, nameColor, detail, icon }) => {
        const listed = marketplace[key] || 0
        const profit = listed * (margin / 100)
        return (
          <div key={key} className={`rounded-lg border ${border} ${bg} px-3 py-2`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="text-xs">{icon}</span>
                <span className={`text-xs font-bold ${nameColor}`}>{name}</span>
                <span className={`text-[10px] font-semibold px-1 py-0.5 rounded-full ${badgeColor}`}>{badge}</span>
              </div>
              <p className={`text-base font-bold tabular-nums ${nameColor}`}>
                {fmt(listed)}
              </p>
            </div>
            <div className="flex items-center justify-between mt-0.5">
              <p className="text-[10px] text-zinc-500">{detail}</p>
              <p className="text-[10px] font-semibold text-amber-400">
                lucro {fmt(profit)}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
