export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET')

  const { url } = req.query
  if (!url) return res.status(400).json({ error: 'URL obrigatória' })

  const match = url.match(/\/models\/(\d+)/)
  if (!match) return res.status(400).json({ error: 'URL do MakerWorld inválida. Use: makerworld.com/models/...' })

  const modelId = match[1]
  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8',
  }

  // Tenta a API oficial do MakerWorld primeiro
  try {
    const apiRes = await fetch(
      `https://makerworld.com/api/v1/model-item/detail?id=${modelId}`,
      { headers: { ...headers, Accept: 'application/json' } }
    )
    if (apiRes.ok) {
      const data = await apiRes.json()
      const result = extractFromApi(data)
      if (result) return res.status(200).json(result)
    }
  } catch (_) {}

  // Fallback: parse do HTML (Next.js __NEXT_DATA__)
  try {
    const pageRes = await fetch(`https://makerworld.com/en/models/${modelId}`, { headers })
    if (!pageRes.ok) return res.status(502).json({ error: 'MakerWorld não respondeu' })

    const html = await pageRes.text()
    const result = extractFromHtml(html)
    if (result) return res.status(200).json(result)

    return res.status(404).json({ error: 'Peso e tempo não encontrados na página' })
  } catch (e) {
    return res.status(500).json({ error: 'Erro ao buscar a página' })
  }
}

// --- parsers ---

function extractFromApi(data) {
  // Navega pelos prováveis campos da API do MakerWorld
  const profiles = data.printProfiles ?? data.profiles ?? data.items ?? []
  const profile = Array.isArray(profiles) ? profiles[0] : null
  if (!profile) return null

  const rawTime = profile.estimatedTime ?? profile.printTime ?? profile.time
  const weight  = profile.weight ?? profile.filamentWeight ?? profile.totalWeight

  if (!rawTime || !weight) return null

  return {
    printTime: toHours(rawTime),
    weight:    Number(weight),
    title:     data.title ?? data.name ?? null,
  }
}

function extractFromHtml(html) {
  // Next.js embeds todos os dados da página em __NEXT_DATA__
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)
  if (m) {
    try {
      const json = JSON.parse(m[1])
      const found = deepSearch(json, 0)
      if (found) return found
    } catch (_) {}
  }

  // Regex direta como último recurso
  const wMatch = html.match(/"weight"\s*:\s*(\d+(?:\.\d+)?)/)
  const tMatch = html.match(/"estimatedTime"\s*:\s*(\d+(?:\.\d+)?)/)
    ?? html.match(/"printTime"\s*:\s*(\d+(?:\.\d+)?)/)

  if (wMatch && tMatch) {
    return {
      weight:    Number(wMatch[1]),
      printTime: toHours(Number(tMatch[1])),
    }
  }

  return null
}

function deepSearch(obj, depth) {
  if (depth > 12 || !obj || typeof obj !== 'object') return null

  if (Array.isArray(obj)) {
    for (const item of obj) {
      const r = deepSearch(item, depth + 1)
      if (r) return r
    }
    return null
  }

  const rawTime = obj.estimatedTime ?? obj.printTime ?? obj.time
  const weight  = obj.weight ?? obj.filamentWeight ?? obj.totalWeight

  if (rawTime != null && weight != null && Number(weight) > 0) {
    return {
      printTime: toHours(Number(rawTime)),
      weight:    Number(weight),
      title:     obj.title ?? obj.name ?? null,
    }
  }

  for (const key of Object.keys(obj)) {
    const r = deepSearch(obj[key], depth + 1)
    if (r) return r
  }

  return null
}

// Normaliza para horas: se > 300, assume que está em segundos
function toHours(value) {
  return value > 300 ? Math.round((value / 3600) * 10) / 10 : Number(value)
}
