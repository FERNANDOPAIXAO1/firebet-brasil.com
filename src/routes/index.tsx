import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: FireBetLanding,
})

// ─── Data ───────────────────────────────────────────────────────────────────

const TICKER_ITEMS = [
  { sport: '⚽', match: 'Flamengo vs Palmeiras', odd1: '2.10', oddX: '3.20', odd2: '3.50' },
  { sport: '🏀', match: 'Lakers vs Celtics', odd1: '1.85', oddX: '–', odd2: '1.95' },
  { sport: '🎾', match: 'Alcaraz vs Djokovic', odd1: '2.40', oddX: '–', odd2: '1.60' },
  { sport: '⚽', match: 'Corinthians vs São Paulo', odd1: '2.80', oddX: '3.10', odd2: '2.30' },
  { sport: '🏎️', match: 'F1 Brasil GP – Verstappen', odd1: '1.95', oddX: '–', odd2: '4.20' },
  { sport: '🥊', match: 'UFC 310 – Pereira vs Rakic', odd1: '1.70', oddX: '–', odd2: '2.10' },
  { sport: '⚽', match: 'Real Madrid vs Barcelona', odd1: '2.05', oddX: '3.30', odd2: '3.45' },
  { sport: '🏐', match: 'Brasil vs Argentina (Vôlei)', odd1: '1.40', oddX: '–', odd2: '2.90' },
]

const SPORTS = [
  { id: 'football', label: 'Futebol', emoji: '⚽', big: true, color: '#1a3a1a' },
  { id: 'basketball', label: 'Basquete', emoji: '🏀', big: false, color: '#3a1a0a' },
  { id: 'tennis', label: 'Tênis', emoji: '🎾', big: false, color: '#0a2a3a' },
  { id: 'ufc', label: 'UFC / MMA', emoji: '🥊', big: false, color: '#2a0a1a' },
  { id: 'f1', label: 'Fórmula 1', emoji: '🏎️', big: false, color: '#1a1a3a' },
  { id: 'volleyball', label: 'Vôlei', emoji: '🏐', big: false, color: '#0a2a2a' },
  { id: 'esports', label: 'E-Sports', emoji: '🎮', big: false, color: '#1a0a3a' },
]

const LIVE_MATCHES = [
  {
    id: 1,
    home: { name: 'Flamengo', flag: '🔴⚫', score: 2 },
    away: { name: 'Palmeiras', flag: '🟢⚫', score: 1 },
    time: "67'",
    league: 'Brasileirão Série A',
    odds: { home: '1.85', draw: '3.40', away: '4.20' },
  },
  {
    id: 2,
    home: { name: 'São Paulo', flag: '⚪🔴', score: 0 },
    away: { name: 'Corinthians', flag: '⚫⚪', score: 0 },
    time: "23'",
    league: 'Brasileirão Série A',
    odds: { home: '2.60', draw: '3.10', away: '2.55' },
  },
  {
    id: 3,
    home: { name: 'Grêmio', flag: '🔵⚫', score: 1 },
    away: { name: 'Internacional', flag: '🔴⚪', score: 1 },
    time: "51'",
    league: 'Gauchão',
    odds: { home: '2.90', draw: '2.80', away: '2.60' },
  },
]

const CASINO_GAMES = [
  { id: 1, name: 'Gates of Olympus', provider: 'Pragmatic Play', rtp: '96.5%', badge: 'hot', emoji: '⚡', bg: '#1a0a30' },
  { id: 2, name: 'Sweet Bonanza', provider: 'Pragmatic Play', rtp: '96.5%', badge: 'hot', emoji: '🍭', bg: '#1a0030' },
  { id: 3, name: 'Big Bass Bonanza', provider: 'Pragmatic Play', rtp: '96.7%', badge: 'new', emoji: '🎣', bg: '#001a30' },
  { id: 4, name: 'Book of Dead', provider: 'Play\'n GO', rtp: '96.2%', badge: null, emoji: '📖', bg: '#1a1000' },
  { id: 5, name: 'Starburst', provider: 'NetEnt', rtp: '96.1%', badge: null, emoji: '⭐', bg: '#1a0020' },
  { id: 6, name: 'Wolf Gold', provider: 'Pragmatic Play', rtp: '96.0%', badge: 'hot', emoji: '🐺', bg: '#001a10' },
  { id: 7, name: 'Aviator', provider: 'Spribe', rtp: '97.0%', badge: 'new', emoji: '✈️', bg: '#00101a' },
  { id: 8, name: 'Crazy Time', provider: 'Evolution', rtp: '95.5%', badge: 'hot', emoji: '🎡', bg: '#1a0010' },
]

const PROMOS = [
  {
    id: 1,
    big: true,
    tag: 'BÔNUS DE BOAS-VINDAS',
    title: 'Até R$2.000 + 200 Giros Grátis',
    desc: 'Faça seu primeiro depósito e receba 100% de bônus até R$2.000 mais 200 giros grátis nos melhores slots.',
    cta: 'Resgatar Bônus',
    badge: 'EXCLUSIVO',
    emoji: '🔥',
  },
  {
    id: 2,
    big: false,
    tag: 'CASHBACK SEMANAL',
    title: '10% de Volta Todo Domingo',
    desc: 'Receba 10% de cashback sobre suas perdas líquidas toda semana, automaticamente.',
    cta: 'Saiba Mais',
    badge: 'SEMANAL',
    emoji: '💰',
  },
  {
    id: 3,
    big: false,
    tag: 'RELOAD SEGUNDA-FEIRA',
    title: '50% até R$500',
    desc: 'Toda segunda-feira recarregue sua conta e ganhe 50% de bônus extra para começar a semana.',
    cta: 'Depositar Agora',
    badge: 'SEGUNDA',
    emoji: '🚀',
  },
]

const FEATURES = [
  { icon: '🔒', title: 'Segurança Máxima', desc: 'Criptografia SSL 256-bit e autenticação em dois fatores protegem sua conta.' },
  { icon: '⚡', title: 'Pagamento Rápido', desc: 'Saques via Pix processados em até 10 minutos, 24h por dia, 7 dias por semana.' },
  { icon: '📊', title: 'Melhores Odds', desc: 'As maiores odds do mercado brasileiro, com margem mínima para maximizar seus ganhos.' },
  { icon: '🎧', title: 'Suporte 24/7', desc: 'Time de suporte em português disponível via chat, WhatsApp e e-mail a qualquer hora.' },
  { icon: '♻️', title: 'Jogo Responsável', desc: 'Ferramentas de autoexclusão, limites de depósito e suporte profissional.' },
  { icon: '💳', title: '+20 Métodos de Pagamento', desc: 'Pix, boleto, cartões, cripto e carteiras digitais. Depósito mínimo de R$20.' },
]

// ─── Component ───────────────────────────────────────────────────────────────

function FireBetLanding() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [selectedOdds, setSelectedOdds] = useState<Record<string, string>>({})
  const [depositAmount, setDepositAmount] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  // Custom cursor
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top = e.clientY + 'px'
      }
      if (ringRef.current) {
        setTimeout(() => {
          if (ringRef.current) {
            ringRef.current.style.left = e.clientX + 'px'
            ringRef.current.style.top = e.clientY + 'px'
          }
        }, 80)
      }
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12 }
    )
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const toggleOdd = (key: string) => {
    setSelectedOdds(prev => ({ ...prev, [key]: prev[key] ? '' : key }))
  }

  const PRESET_AMOUNTS = [
    { value: '50', bonus: null },
    { value: '100', bonus: '+5%' },
    { value: '200', bonus: '+10%' },
    { value: '500', bonus: '+15%' },
  ]

  return (
    <>
      {/* Custom cursor */}
      <div ref={cursorRef} className="cursor" />
      <div ref={ringRef} className="cursor-ring" />

      {/* ── NAVIGATION ── */}
      <nav style={{ background: 'rgba(5,7,10,0.92)', borderBottom: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(16px)' }}
        className="fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="hex-logo logo-pulse w-10 h-10 flex items-center justify-center text-lg font-display"
              style={{ background: 'linear-gradient(135deg, #ff1a00, #ff6b00)', color: '#fff' }}>
              🔥
            </div>
            <span className="text-fire text-3xl" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}>
              FIREBET
            </span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium" style={{ color: 'rgba(232,234,240,0.7)' }}>
            {['Esportes', 'Ao Vivo', 'Cassino', 'Promoções', 'App'].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace('ç','c').replace('õ','o')}`}
                className="hover:text-white transition-colors hover:text-orange-400" style={{ cursor: 'none' }}>
                {item}
              </a>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button className="btn-ghost px-5 py-2 rounded-full text-sm">Entrar</button>
            <button className="btn-fire px-5 py-2 rounded-full text-sm">Cadastrar</button>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden text-white text-xl" style={{ cursor: 'none' }} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden px-4 pb-4 flex flex-col gap-3" style={{ background: 'rgba(5,7,10,0.98)' }}>
            {['Esportes', 'Ao Vivo', 'Cassino', 'Promoções', 'App'].map(item => (
              <a key={item} href="#" className="py-2 border-b text-sm" style={{ borderColor: 'rgba(255,255,255,0.08)', cursor: 'none' }}>
                {item}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <button className="btn-ghost flex-1 py-2 rounded-full text-sm">Entrar</button>
              <button className="btn-fire flex-1 py-2 rounded-full text-sm">Cadastrar</button>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ paddingTop: '72px' }}>
        {/* Stadium background */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, #05070a 0%, #0d1520 40%, #1a0a05 100%)',
        }}>
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'radial-gradient(ellipse 80% 60% at 60% 50%, rgba(255,107,0,0.3) 0%, transparent 60%)',
          }} />
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.015) 40px, rgba(255,255,255,0.015) 41px),
                              repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.015) 40px, rgba(255,255,255,0.015) 41px)`,
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Left – text */}
            <div className="flex-1 max-w-2xl">
              {/* Eyebrow badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 fade-up fade-up-1"
                style={{ background: 'rgba(255,26,0,0.12)', border: '1px solid rgba(255,26,0,0.3)' }}>
                <span className="live-dot w-2 h-2 rounded-full inline-block" style={{ background: '#22c55e' }} />
                <span className="text-xs font-semibold" style={{ color: '#22c55e' }}>AO VIVO AGORA</span>
                <span className="text-xs" style={{ color: 'rgba(232,234,240,0.6)' }}>· 2.847 apostas ativas</span>
              </div>

              <h1 className="leading-none mb-6 fade-up fade-up-2"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(3.5rem, 8vw, 7rem)', lineHeight: '0.95' }}>
                APOSTE <span className="text-fire">COM FOGO</span><br />
                VENÇA COM <span className="text-fire">ESTILO</span>
              </h1>

              <p className="text-lg mb-8 max-w-lg fade-up fade-up-3" style={{ color: 'rgba(232,234,240,0.65)', lineHeight: 1.7 }}>
                A plataforma de apostas esportivas mais quente do Brasil. Odds imbatíveis, pagamento via Pix em minutos e bônus que realmente valem a pena.
              </p>

              <div className="flex flex-wrap gap-4 fade-up fade-up-4">
                <button className="btn-fire px-8 py-3.5 rounded-full text-base font-semibold">
                  🔥 Cadastrar Agora
                </button>
                <button className="btn-ghost px-8 py-3.5 rounded-full text-base font-semibold">
                  ▶ Ver Ao Vivo
                </button>
              </div>

              {/* Trust badges */}
              <div className="flex items-center gap-6 mt-8 fade-up fade-up-5">
                {[
                  { val: '+2M', label: 'Usuários ativos' },
                  { val: '99.9%', label: 'Uptime garantido' },
                  { val: '<10min', label: 'Saque via Pix' },
                ].map(stat => (
                  <div key={stat.val}>
                    <div className="text-xl font-bold text-fire">{stat.val}</div>
                    <div className="text-xs" style={{ color: 'rgba(232,234,240,0.5)' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right – stats sidebar */}
            <div className="flex flex-col gap-4 w-full max-w-xs fade-up fade-up-3">
              <div className="glass rounded-2xl p-5">
                <div className="text-xs uppercase tracking-widest mb-3" style={{ color: 'rgba(232,234,240,0.4)' }}>Partida em Destaque</div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-center">
                    <div className="text-3xl mb-1">🔴⚫</div>
                    <div className="text-sm font-semibold">Flamengo</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-display" style={{ fontFamily: "'Bebas Neue', sans-serif", color: 'rgba(255,255,255,0.3)' }}>VS</div>
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs mt-1" style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}>
                      <span className="live-dot w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#22c55e' }} />
                      67'
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-1">🟢⚫</div>
                    <div className="text-sm font-semibold">Palmeiras</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[['1', '1.85'], ['X', '3.40'], ['2', '4.20']].map(([label, odd]) => (
                    <button key={label} className="odds-btn rounded-lg py-2 text-center" onClick={() => toggleOdd(`hero-${label}`)}>
                      <div className="text-xs mb-0.5" style={{ color: 'rgba(232,234,240,0.5)' }}>{label}</div>
                      <div className="font-bold text-sm">{odd}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-5">
                <div className="text-xs uppercase tracking-widest mb-3" style={{ color: 'rgba(232,234,240,0.4)' }}>Jackpot do Dia</div>
                <div className="text-3xl font-display text-fire mb-1" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>R$ 1.247.830</div>
                <div className="text-xs" style={{ color: 'rgba(232,234,240,0.5)' }}>Gates of Olympus · Acumulado</div>
                <div className="mt-3 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
                  <div className="h-full rounded-full" style={{ width: '73%', background: 'linear-gradient(90deg, #ff1a00, #ffd000)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ODDS TICKER ── */}
      <div style={{ background: 'rgba(255,26,0,0.08)', borderTop: '1px solid rgba(255,26,0,0.2)', borderBottom: '1px solid rgba(255,26,0,0.2)', overflow: 'hidden' }}>
        <div className="flex items-center">
          <div className="shrink-0 px-4 py-3 text-xs font-bold uppercase tracking-widest flex items-center gap-2 z-10"
            style={{ background: 'linear-gradient(135deg, #ff1a00, #ff6b00)', color: '#fff', minWidth: '100px' }}>
            <span className="live-dot w-2 h-2 rounded-full inline-block" style={{ background: '#fff' }} />
            AO VIVO
          </div>
          <div className="overflow-hidden flex-1">
            <div className="ticker-track flex gap-0 whitespace-nowrap">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                <div key={i} className="inline-flex items-center gap-3 px-6 py-3 border-r shrink-0"
                  style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <span className="text-base">{item.sport}</span>
                  <span className="text-sm font-medium" style={{ color: 'rgba(232,234,240,0.8)' }}>{item.match}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,26,0,0.15)', color: '#ff6b00' }}>{item.odd1}</span>
                  {item.oddX !== '–' && (
                    <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(232,234,240,0.6)' }}>{item.oddX}</span>
                  )}
                  <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,26,0,0.15)', color: '#ff6b00' }}>{item.odd2}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── SPORTS GRID ── */}
      <section id="esportes" className="py-20 max-w-7xl mx-auto px-4">
        <div className="reveal mb-10">
          <div className="section-accent" />
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}>
            MODALIDADES
          </h2>
          <p className="text-sm mt-1" style={{ color: 'rgba(232,234,240,0.5)' }}>Aposte em +30 esportes com as melhores odds</p>
        </div>

        <div className="grid grid-cols-4 gap-3 auto-rows-[160px] reveal">
          {SPORTS.map(sport => (
            <div key={sport.id}
              className={`sport-card rounded-2xl ${sport.big ? 'col-span-2 row-span-2' : 'col-span-1'}`}
              style={{ background: `linear-gradient(135deg, ${sport.color} 0%, #0b0f15 100%)`, border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="w-full h-full flex flex-col items-center justify-center relative">
                <span style={{ fontSize: sport.big ? '5rem' : '2.5rem' }}>{sport.emoji}</span>
                <span className={`font-bold mt-2 ${sport.big ? 'text-xl' : 'text-sm'}`}>{sport.label}</span>
                {sport.big && (
                  <span className="text-xs mt-1" style={{ color: 'rgba(232,234,240,0.4)' }}>+500 mercados disponíveis</span>
                )}
                <div className="play-overlay rounded-2xl">
                  <div className="text-white flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                      style={{ background: 'linear-gradient(135deg, #ff1a00, #ff6b00)' }}>▶</div>
                    <span className="text-sm font-semibold">Apostar Agora</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── LIVE MATCHES ── */}
      <section id="ao-vivo" className="py-20" style={{ background: 'linear-gradient(180deg, var(--dk) 0%, var(--dk2) 100%)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="reveal flex items-center justify-between mb-10">
            <div>
              <div className="section-accent" />
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}>
                PARTIDAS AO VIVO
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)' }}>
              <span className="live-dot w-2 h-2 rounded-full inline-block" style={{ background: '#22c55e' }} />
              <span className="text-xs font-semibold" style={{ color: '#22c55e' }}>148 jogos ao vivo</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {LIVE_MATCHES.map(match => (
              <div key={match.id} className="glass rounded-2xl p-5 reveal hover:border-orange-500/30 transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs" style={{ color: 'rgba(232,234,240,0.4)' }}>{match.league}</span>
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs"
                    style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e' }}>
                    <span className="live-dot w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#22c55e' }} />
                    {match.time}
                  </div>
                </div>

                <div className="flex items-center justify-between mb-5">
                  <div className="text-center flex-1">
                    <div className="text-3xl mb-1">{match.home.flag}</div>
                    <div className="text-sm font-semibold">{match.home.name}</div>
                  </div>
                  <div className="text-center px-4">
                    <div className="text-3xl font-display" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#fff' }}>
                      {match.home.score} – {match.away.score}
                    </div>
                  </div>
                  <div className="text-center flex-1">
                    <div className="text-3xl mb-1">{match.away.flag}</div>
                    <div className="text-sm font-semibold">{match.away.name}</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '1', value: match.odds.home },
                    { label: 'X', value: match.odds.draw },
                    { label: '2', value: match.odds.away },
                  ].map(({ label, value }) => {
                    const key = `${match.id}-${label}`
                    return (
                      <button key={label}
                        className={`odds-btn rounded-xl py-2.5 text-center ${selectedOdds[key] ? 'selected' : ''}`}
                        onClick={() => toggleOdd(key)}>
                        <div className="text-xs mb-0.5" style={{ color: selectedOdds[key] ? 'rgba(255,255,255,0.7)' : 'rgba(232,234,240,0.4)' }}>{label}</div>
                        <div className="font-bold text-sm">{value}</div>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CASINO GAMES ── */}
      <section id="cassino" className="py-20 max-w-7xl mx-auto px-4">
        <div className="reveal mb-10">
          <div className="section-accent" />
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}>
            CASSINO AO VIVO
          </h2>
          <p className="text-sm mt-1" style={{ color: 'rgba(232,234,240,0.5)' }}>+3.000 jogos dos melhores provedores</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 reveal">
          {CASINO_GAMES.map(game => (
            <div key={game.id} className="casino-card" style={{ background: `linear-gradient(135deg, ${game.bg} 0%, #0b0f15 100%)`, border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="aspect-[3/4] flex flex-col items-center justify-center p-4 relative">
                {game.badge && (
                  <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full text-white ${game.badge === 'hot' ? 'badge-hot' : 'badge-new'}`}>
                    {game.badge === 'hot' ? '🔥 HOT' : '✨ NEW'}
                  </span>
                )}
                <span style={{ fontSize: '3.5rem' }}>{game.emoji}</span>
                <div className="text-center mt-3">
                  <div className="text-sm font-semibold leading-tight">{game.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'rgba(232,234,240,0.4)' }}>{game.provider}</div>
                  <div className="text-xs mt-1 font-medium" style={{ color: '#ff6b00' }}>RTP {game.rtp}</div>
                </div>
                <div className="casino-overlay rounded-xl">
                  <button className="btn-fire px-5 py-2 rounded-full text-sm font-semibold">▶ Jogar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROMOTIONS ── */}
      <section id="promocoes" className="py-20" style={{ background: 'linear-gradient(180deg, var(--dk2) 0%, var(--dk) 100%)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="reveal mb-10">
            <div className="section-accent" />
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}>
              PROMOÇÕES EXCLUSIVAS
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5 reveal">
            {PROMOS.map(promo => (
              <div key={promo.id} className={`promo-card p-6 ${promo.big ? 'md:col-span-1 md:row-span-2' : ''}`}>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full mb-4 text-xs font-bold"
                  style={{ background: 'rgba(255,26,0,0.15)', color: '#ff6b00', border: '1px solid rgba(255,107,0,0.2)' }}>
                  {promo.badge}
                </div>
                <div className="text-4xl mb-3">{promo.emoji}</div>
                <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'rgba(232,234,240,0.4)' }}>{promo.tag}</div>
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: promo.big ? '1.8rem' : '1.3rem' }}>
                  {promo.title}
                </h3>
                <p className="text-sm mb-5" style={{ color: 'rgba(232,234,240,0.6)', lineHeight: 1.7 }}>{promo.desc}</p>
                <button className="btn-fire px-6 py-2.5 rounded-full text-sm font-semibold w-full">
                  {promo.cta}
                </button>
                {promo.big && (
                  <div className="mt-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="text-xs" style={{ color: 'rgba(232,234,240,0.3)' }}>* T&C aplicam-se. Jogue responsavelmente. +18.</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEPOSIT ── */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="reveal grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="section-accent" />
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}>
              DEPÓSITO <span className="text-fire">INSTANTÂNEO</span>
            </h2>
            <p className="mt-3 mb-6" style={{ color: 'rgba(232,234,240,0.6)' }}>
              Deposite em segundos com Pix e comece a apostar imediatamente. Sem taxas escondidas.
            </p>

            {/* Payment methods */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { name: 'Pix', emoji: '⚡', primary: true },
                { name: 'Cartão', emoji: '💳', primary: false },
                { name: 'Boleto', emoji: '📄', primary: false },
                { name: 'Cripto', emoji: '₿', primary: false },
              ].map(pm => (
                <div key={pm.name} className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium"
                  style={{
                    background: pm.primary ? 'rgba(255,26,0,0.15)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${pm.primary ? 'rgba(255,107,0,0.4)' : 'rgba(255,255,255,0.1)'}`,
                    color: pm.primary ? '#ff6b00' : 'rgba(232,234,240,0.7)',
                  }}>
                  <span>{pm.emoji}</span> {pm.name}
                </div>
              ))}
            </div>

            {/* Preset amounts */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {PRESET_AMOUNTS.map(preset => (
                <button key={preset.value}
                  className="relative py-3 rounded-xl text-sm font-bold transition-all"
                  style={{
                    background: depositAmount === preset.value ? 'linear-gradient(135deg, #ff1a00, #ff6b00)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${depositAmount === preset.value ? 'transparent' : 'rgba(255,255,255,0.1)'}`,
                    cursor: 'none',
                  }}
                  onClick={() => setDepositAmount(preset.value)}>
                  R${preset.value}
                  {preset.bonus && (
                    <span className="absolute -top-2 -right-2 text-[9px] font-bold px-1.5 py-0.5 rounded-full text-white"
                      style={{ background: '#22c55e' }}>
                      {preset.bonus}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <input
                type="number"
                placeholder="Ou insira outro valor (mín. R$20)"
                value={depositAmount}
                onChange={e => setDepositAmount(e.target.value)}
                className="firebet-input flex-1 rounded-xl px-4 py-3 text-sm"
              />
              <button className="btn-fire px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap">
                Depositar ⚡
              </button>
            </div>

            <div className="flex items-center gap-2 mt-4 text-xs" style={{ color: 'rgba(232,234,240,0.35)' }}>
              <span>🔒</span>
              <span>Pagamentos 100% seguros · SSL 256-bit · Licenciado pela Secretaria de Prêmios e Apostas</span>
            </div>
          </div>

          {/* Deposit visual */}
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-6xl mb-4">⚡</div>
            <div className="text-3xl font-display text-fire mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              DEPÓSITO EM &lt;5 SEGUNDOS
            </div>
            <p className="text-sm mb-6" style={{ color: 'rgba(232,234,240,0.5)' }}>Via Pix 24 horas por dia, 7 dias por semana</p>
            <div className="space-y-3 text-left">
              {[
                '✅ Pix confirmado instantaneamente',
                '✅ Bônus aplicado automaticamente',
                '✅ Sem taxas de depósito',
                '✅ Saque mínimo de R$30',
              ].map(item => (
                <div key={item} className="text-sm" style={{ color: 'rgba(232,234,240,0.7)' }}>{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── APP SECTION ── */}
      <section id="app" className="py-20 overflow-hidden" style={{ background: 'linear-gradient(180deg, var(--dk2) 0%, var(--dk3) 100%)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <div className="section-accent" />
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}>
                APOSTE EM <span className="text-fire">QUALQUER LUGAR</span>
              </h2>
              <p className="mt-3 mb-6" style={{ color: 'rgba(232,234,240,0.6)' }}>
                Baixe o aplicativo FireBet e tenha toda a emoção das apostas na palma da sua mão. Disponível para iOS e Android.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  '⚡ Apostas ao vivo em tempo real',
                  '🔔 Notificações de gols e resultados',
                  '💰 Saque rápido via Pix pelo app',
                  '📊 Estatísticas e análises ao vivo',
                  '🎰 Cassino completo no celular',
                ].map(item => (
                  <div key={item} className="flex items-center gap-3 text-sm" style={{ color: 'rgba(232,234,240,0.75)' }}>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button className="btn-fire px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2">
                  🍎 App Store
                </button>
                <button className="btn-ghost px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2">
                  🤖 Google Play
                </button>
              </div>
            </div>

            {/* Phone mockups */}
            <div className="reveal flex justify-center gap-8 relative">
              <div className="phone-mock" style={{ transform: 'rotate(-6deg) translateY(20px)' }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ paddingTop: '50px' }}>
                  <div className="text-4xl mb-2">⚽</div>
                  <div className="text-xs font-bold text-center px-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.1rem', color: '#ff6b00' }}>FLAMENGO 2–1</div>
                  <div className="text-xs text-center mt-1" style={{ color: 'rgba(232,234,240,0.4)' }}>Palmeiras · 67'</div>
                  <div className="mt-4 w-full px-4 space-y-2">
                    {['Casa 1.85', 'Empate 3.40', 'Fora 4.20'].map(o => (
                      <div key={o} className="rounded-lg py-2 text-center text-xs font-semibold"
                        style={{ background: 'rgba(255,26,0,0.15)', color: '#ff6b00', border: '1px solid rgba(255,107,0,0.2)' }}>{o}</div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="phone-mock" style={{ transform: 'rotate(6deg) translateY(-20px)' }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ paddingTop: '50px' }}>
                  <div className="text-4xl mb-2">🎰</div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.1rem', color: '#ffd000' }}>GATES OF OLYMPUS</div>
                  <div className="text-xs text-center mt-1" style={{ color: 'rgba(232,234,240,0.4)' }}>RTP 96.5% · Pragmatic</div>
                  <div className="mt-4 w-full px-4">
                    <div className="rounded-xl py-3 text-center text-sm font-bold"
                      style={{ background: 'linear-gradient(135deg, #ff1a00, #ff6b00)', color: '#fff' }}>▶ Jogar Agora</div>
                  </div>
                  <div className="mt-3 text-xs" style={{ color: '#22c55e' }}>🔥 Jackpot: R$1.247.830</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="reveal text-center mb-12">
          <div className="section-accent mx-auto" />
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}>
            POR QUE ESCOLHER A <span className="text-fire">FIREBET</span>?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal">
          {FEATURES.map(feat => (
            <div key={feat.title} className="glass rounded-2xl p-6 hover:border-orange-500/20 transition-colors"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="feat-icon mb-4">{feat.icon}</div>
              <h3 className="font-bold mb-2 text-base">{feat.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(232,234,240,0.55)' }}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: 'var(--dk2)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="hex-logo logo-pulse w-10 h-10 flex items-center justify-center text-lg"
                  style={{ background: 'linear-gradient(135deg, #ff1a00, #ff6b00)' }}>
                  🔥
                </div>
                <span className="text-fire text-3xl" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>FIREBET</span>
              </div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(232,234,240,0.45)', maxWidth: '280px' }}>
                A plataforma de apostas esportivas e cassino online mais segura e emocionante do Brasil. Licenciada e regulamentada.
              </p>
              {/* Responsible gaming */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ background: 'rgba(255,26,0,0.15)', border: '1px solid rgba(255,26,0,0.3)', color: '#ff6b00' }}>
                  18+
                </div>
                <div className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(232,234,240,0.5)' }}>
                  Jogo Responsável
                </div>
                <div className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(232,234,240,0.5)' }}>
                  🔒 SSL
                </div>
              </div>
            </div>

            {/* Nav columns */}
            {[
              { title: 'Esportes', links: ['Futebol', 'Basquete', 'Tênis', 'UFC/MMA', 'Fórmula 1', 'Vôlei', 'E-Sports'] },
              { title: 'Cassino', links: ['Slots', 'Cassino Ao Vivo', 'Roleta', 'Blackjack', 'Baccarat', 'Poker'] },
              { title: 'Ajuda', links: ['Central de Ajuda', 'Como Depositar', 'Como Sacar', 'Termos de Bônus', 'Contato 24/7'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-bold text-sm uppercase tracking-widest mb-4" style={{ color: '#ff6b00' }}>{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-sm transition-colors hover:text-orange-400"
                        style={{ color: 'rgba(232,234,240,0.45)', cursor: 'none' }}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Legal */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '24px' }}>
            <p className="text-xs leading-relaxed mb-3" style={{ color: 'rgba(232,234,240,0.25)' }}>
              FireBet é operado pela FireBet Entretenimento Digital Ltda., inscrita no CNPJ 00.000.000/0001-00, com sede em São Paulo, SP, Brasil.
              Licença concedida pela Secretaria de Prêmios e Apostas do Ministério da Fazenda, conforme a Lei nº 14.790/2023.
              As apostas esportivas e jogos de cassino envolvem risco. Jogue com responsabilidade. Proibido para menores de 18 anos.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs" style={{ color: 'rgba(232,234,240,0.25)' }}>
                {['Política de Privacidade', 'Termos de Uso', 'Jogo Responsável', 'Política de Cookies'].map(item => (
                  <a key={item} href="#" className="hover:text-orange-400 transition-colors" style={{ cursor: 'none' }}>{item}</a>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 px-2 py-1 rounded text-xs"
                  style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(232,234,240,0.3)' }}>
                  ☁️ Cloudflare Protected
                </div>
                <div className="flex items-center gap-1 px-2 py-1 rounded text-xs"
                  style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(232,234,240,0.3)' }}>
                  🔒 SSL 256-bit
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
