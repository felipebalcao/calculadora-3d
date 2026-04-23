const fmt = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v || 0)

const platforms = [
  {
    key: 'mlClassico',
    name: 'Mercado Livre',
    badge: 'Clássico',
    badgeColor: 'bg-yellow-100 text-yellow-700',
    border: 'border-yellow-200',
    bg: 'bg-yellow-50',
    nameColor: 'text-yellow-800',
    detail: '11% + R$ 6,00 fixo',
    icon: '🛒',
  },
  {
    key: 'mlPremium',
    name: 'Mercado Livre',
    badge: 'Premium',
    badgeColor: 'bg-amber-100 text-amber-700',
    border: 'border-amber-200',
    bg: 'bg-amber-50',
    nameColor: 'text-amber-800',
    detail: '16% + R$ 6,00 fixo · frete grátis incluso',
    icon: '⭐',
  },
  {
    key: 'shopee',
    name: 'Shopee',
    badge: 'Padrão',
    badgeColor: 'bg-orange-100 text-orange-700',
    border: 'border-orange-200',
    bg: 'bg-orange-50',
    nameColor: 'text-orange-800',
    detail: '14% taxa + 6% frete grátis + R$ 4,00 fixo',
    icon: '🛍️',
  },
]

export function MarketplacePanel({ marketplace, kitMode = false }) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
        Preço por plataforma {kitMode && <span className="text-violet-400">(kit)</span>}
      </p>
      {platforms.map(({ key, name, badge, badgeColor, border, bg, nameColor, detail, icon }) => (
        <div key={key} className={`rounded-lg border ${border} ${bg} px-3 py-2 flex items-center justify-between`}>
          <div>
            <div className="flex items-center gap-1 mb-0.5">
              <span className="text-xs">{icon}</span>
              <span className={`text-xs font-bold ${nameColor}`}>{name}</span>
              <span className={`text-[10px] font-semibold px-1 py-0.5 rounded-full ${badgeColor}`}>{badge}</span>
            </div>
            <p className="text-[10px] text-slate-400">{detail}</p>
          </div>
          <p className={`text-base font-bold tabular-nums ${nameColor}`}>
            {fmt(marketplace[key])}
          </p>
        </div>
      ))}
    </div>
  )
}
