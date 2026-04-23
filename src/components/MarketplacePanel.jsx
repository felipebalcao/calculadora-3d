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
    <div className="border-t border-slate-100 pt-5 space-y-2.5">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
        Preço sugerido por plataforma {kitMode && <span className="text-violet-400">(kit)</span>}
      </p>
      <p className="text-xs text-slate-400 mb-3 leading-relaxed">
        {kitMode
          ? 'Valor do kit a anunciar para receber seu preço desejado após as taxas.'
          : 'Valor a anunciar para receber seu preço desejado após as taxas.'}
      </p>
      {platforms.map(({ key, name, badge, badgeColor, border, bg, nameColor, detail, icon }) => (
        <div
          key={key}
          className={`rounded-xl border ${border} ${bg} p-4`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="text-sm">{icon}</span>
              <span className={`text-xs font-bold ${nameColor}`}>{name}</span>
              <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${badgeColor}`}>
                {badge}
              </span>
            </div>
          </div>
          <p className={`text-xl font-bold tabular-nums ${nameColor}`}>
            {fmt(marketplace[key])}
          </p>
          <p className="text-xs text-slate-400 mt-1">{detail}</p>
        </div>
      ))}
    </div>
  )
}
