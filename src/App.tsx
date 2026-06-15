import {
  ArrowRight, Bike, CalendarDays, Check, ChevronRight, Clock3, Facebook,
  Flame, HeartHandshake, MapPin, Menu as MenuIcon, MessageCircle, Phone, Quote,
  ShoppingBag, Sparkles, Star, UsersRound, UtensilsCrossed, X,
} from 'lucide-react'
import { createContext, useContext, useState, type ReactNode } from 'react'
import { business, menu, whatsappUrl } from './data/business'

const navItems = [['Menu', '#menu'], ['Special', '#special'], ['Catering', '#catering'], ['Find us', '#location']]
const OrderContext = createContext<(message?: string) => void>(() => undefined)

function OrderLink({ children, message, className = '', ariaLabel }: { children: ReactNode; message?: string; className?: string; ariaLabel?: string }) {
  const openOrder = useContext(OrderContext)
  return <a className={className} href={whatsappUrl(message)} aria-label={ariaLabel} onClick={(event) => { event.preventDefault(); openOrder(message) }}>{children}</a>
}

function OrderHandoff({ message, onClose }: { message: string | null; onClose: () => void }) {
  const [copied, setCopied] = useState(false)
  if (!message) return null

  const copyNumber = async () => {
    await navigator.clipboard.writeText(business.phoneDisplay)
    setCopied(true)
  }

  return <div className="order-overlay" role="presentation" onClick={onClose}>
    <section className="order-handoff" role="dialog" aria-modal="true" aria-labelledby="order-title" onClick={(event) => event.stopPropagation()}>
      <button className="order-close" type="button" aria-label="Close order options" onClick={onClose}><X /></button>
      <span className="order-icon"><MessageCircle size={28} fill="currentColor" /></span>
      <Eyebrow>Ready to order</Eyebrow>
      <h2 id="order-title">Continue safely to WhatsApp</h2>
      <p>WhatsApp opens outside this website. Your order message is ready and this page will remain available when you return.</p>
      <div className="order-message">{message}</div>
      <a className="btn btn-whatsapp" href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} fill="currentColor" />Open WhatsApp</a>
      <div className="order-fallbacks">
        <a href={`tel:${business.phoneRaw}`}><Phone size={17} />Call {business.phoneDisplay}</a>
        <button type="button" onClick={copyNumber}><ShoppingBag size={17} />{copied ? 'Number copied' : 'Copy number'}</button>
      </div>
    </section>
  </div>
}

function Logo() {
  return <a href="#top" className="logo" aria-label={`${business.name} home`}><span className="logo-mark"><Flame size={22} fill="currentColor" /></span><span><strong>Kasi Flame</strong><small>Kitchen</small></span></a>
}

function WhatsAppButton({ label = 'Order on WhatsApp', className = '' }: { label?: string; className?: string }) {
  return <OrderLink className={`btn btn-primary ${className}`}><MessageCircle size={19} fill="currentColor" />{label}</OrderLink>
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><div className="shell header-inner">
    <Logo />
    <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
    <WhatsAppButton label="Order now" className="header-order" />
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <MenuIcon />}</button>
  </div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ChevronRight size={18} /></a>)}</nav>}</header>
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><Sparkles size={15} />{children}</p>
}

function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'light' : ''}`}><Eyebrow light={light}>{eyebrow}</Eyebrow><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}

function Hero() {
  return <main id="top"><section className="hero"><div className="hero-texture" /><div className="shell hero-grid">
    <div className="hero-copy"><div className="hero-kicker"><span className="pulse-dot" />Fresh from the flame in Soweto</div><h1>Big flavour.<br /><em>Zero waiting.</em></h1><p>Fresh kasi fast food made hot and ready. From filling kotas to burgers, chips, plates, drinks, and weekend specials.</p>
      <div className="hero-actions"><WhatsAppButton /><a className="btn btn-secondary" href="#menu">View the menu<ArrowRight size={19} /></a></div>
      <div className="hero-proof"><div className="avatars"><span>K</span><span>F</span><span>🔥</span></div><p><strong>Local favourite</strong><span>Made fresh. Served with love.</span></p></div>
    </div>
    <div className="hero-visual"><div className="sunburst" /><div className="price-sticker"><small>Combos from</small><strong>R35</strong></div><img src="/images/hero-food-spread.jpg" alt="Kota, burger, chips and cold drink from Kasi Flame Kitchen" /><div className="hero-caption"><Flame size={18} fill="currentColor" /><span><strong>Hot & ready</strong>Order ahead on WhatsApp</span></div></div>
  </div></section></main>
}

const trustItems = [[UtensilsCrossed, 'Fresh meals'], [Bike, 'Fast service'], [HeartHandshake, 'Local favourite'], [UsersRound, 'Catering available']] as const
function TrustStrip() { return <section className="trust-strip" aria-label="Our promises"><div className="shell trust-grid">{trustItems.map(([Icon, label]) => <div key={label}><Icon size={22} /><span>{label}</span></div>)}</div></section> }

function MenuCard({ item, index }: { item: typeof menu[number]; index: number }) {
  return <article className={`menu-card ${item.image ? 'has-image' : `accent-${item.accent}`}`}>
    {item.image ? <div className="menu-image"><img src={item.image} alt={item.category} loading="lazy" />{item.tag && <span>{item.tag}</span>}</div> : <div className="menu-symbol">{index === 2 ? '🍟' : index === 4 ? '🥤' : '🔥'}{item.tag && <span>{item.tag}</span>}</div>}
    <div className="menu-card-body"><h3>{item.category}</h3><ul>{item.items.map(([name, price]) => <li key={name}><span>{name}</span><strong>{price}</strong></li>)}</ul><OrderLink message={`Hi Kasi Flame Kitchen! I want to order from the ${item.category} menu.`}>Order this <ArrowRight size={16} /></OrderLink></div>
  </article>
}

function MenuSection() {
  return <section className="section menu-section" id="menu"><div className="shell"><SectionHeading eyebrow="Pick your favourite" title="The menu that hits the spot." copy="Straight-up good food, generous portions, and prices that make sense." /><div className="menu-grid">{menu.map((item, index) => <MenuCard key={item.category} item={item} index={index} />)}</div></div></section>
}

function FeaturedSpecial() {
  return <section className="special-section" id="special"><div className="shell special-grid"><div className="special-copy"><Eyebrow light>Today’s flame deal</Eyebrow><h2>Full House<br />Kota Combo</h2><p className="special-description">The full experience: loaded Full House Kota, crispy chips, and a cold 440ml drink.</p><ul><li><Check /> Full House Kota</li><li><Check /> Fresh-cut chips</li><li><Check /> 440ml cold drink</li></ul><div className="special-price"><span>All for</span><strong>R75</strong></div><WhatsAppButton label="Get today's special" /></div><div className="special-image"><div className="special-stamp">HOT<br />DEAL</div><img src="/images/full-house-kota.jpg" alt="Full House Kota combo special" loading="lazy" /></div></div></section>
}

const reasons = [['Big portions', 'Meals made to fill you up, not leave you wanting.', ShoppingBag], ['Affordable combos', 'Good value for solo meals, friends, and families.', Star], ['Freshly prepared', 'Made hot when you order with fresh ingredients.', Flame], ['Easy WhatsApp ordering', 'Message, choose your meal, and collect without the wait.', MessageCircle], ['Friendly local service', 'Proudly serving our community with a smile.', HeartHandshake]] as const
function Reasons() { return <section className="section reasons-section"><div className="shell"><SectionHeading eyebrow="Made for the neighbourhood" title="Why locals choose the flame." /><div className="reason-grid">{reasons.map(([title, copy, Icon], i) => <article key={title} className={i === 0 ? 'reason-featured' : ''}><span className="reason-number">0{i + 1}</span><Icon /><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section> }

function Catering() {
  return <section className="section catering-section" id="catering"><div className="shell catering-card"><div><Eyebrow>Feed the whole crew</Eyebrow><h2>Small event?<br />Big appetite?</h2><p>Planning a school activity, church gathering, workplace lunch, or family function? We prepare affordable food packages for groups.</p><OrderLink className="btn btn-dark" message="Hi Kasi Flame Kitchen! Please send me a quote for a group catering order."><UsersRound size={20} />Request a catering quote</OrderLink></div><div className="catering-visual"><span className="circle-label">GROUP<br />ORDERS</span><div className="catering-list"><p><CalendarDays />Weekend functions</p><p><UsersRound />School & church groups</p><p><ShoppingBag />Workplace lunches</p><p><UtensilsCrossed />Family gatherings</p></div></div></div></section>
}

const reviews = [['“The kota was packed and fresh. Proper value for money!”', 'Thando M.', 'Orlando West'], ['“Ordering on WhatsApp is easy and the food is always ready.”', 'Lerato K.', 'Diepkloof'], ['“We ordered for our team lunch. Great portions and friendly service.”', 'Sibusiso N.', 'Pimville']]
function Reviews() { return <section className="section reviews-section"><div className="shell"><SectionHeading eyebrow="Word on the street" title="Good food gets people talking." /><div className="reviews-grid">{reviews.map(([text, name, area]) => <article key={name}><Quote fill="currentColor" /><div className="stars">★★★★★</div><blockquote>{text}</blockquote><p><strong>{name}</strong><span>{area}</span></p></article>)}</div></div></section> }

function Location() {
  return <section className="section location-section" id="location"><div className="shell location-grid"><div><SectionHeading eyebrow="Pull through" title="Hot food, right around the corner." copy={`Serving ${business.serviceArea}. Order ahead and collect without the wait.`} /><a className="btn btn-secondary" href={business.socials.google} target="_blank" rel="noreferrer"><MapPin size={19} />Open in Google Maps</a></div><div className="hours-card"><div className="hours-top"><span><MapPin /></span><div><small>Find us</small><strong>{business.address}</strong></div></div><h3><Clock3 />Trading hours</h3>{business.hours.map(([day, hours]) => <p key={day}><span>{day}</span><strong>{hours}</strong></p>)}</div></div></section>
}

function FinalCta() { return <section className="final-cta"><div className="shell final-grid"><div><span className="cta-flame"><Flame fill="currentColor" /></span><p>Hungry right now?</p><h2>Your next meal is one message away.</h2></div><div><WhatsAppButton label="Order on WhatsApp" /><a className="btn btn-outline" href={`tel:${business.phoneRaw}`}><Phone size={19} />Call {business.phoneDisplay}</a></div></div></section> }

function Footer() { return <footer><div className="shell footer-grid"><div><Logo /><p>{business.slogan}</p></div><div className="footer-links">{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div><div className="social-links"><a href={business.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a><OrderLink className="social-order" ariaLabel="Order on WhatsApp"><MessageCircle /></OrderLink><a href={business.socials.google} target="_blank" rel="noreferrer" aria-label="Google Maps"><MapPin /></a></div></div><div className="shell copyright">© {new Date().getFullYear()} {business.name}. Demo website for client presentation.</div></footer> }

function StickyOrder() { return <div className="sticky-order"><OrderLink><MessageCircle size={21} fill="currentColor" /><span>Order on WhatsApp</span><ChevronRight size={20} /></OrderLink></div> }

export default function App() {
  const [orderMessage, setOrderMessage] = useState<string | null>(null)
  const openOrder = (message = business.whatsappMessage) => setOrderMessage(message)

  return <OrderContext.Provider value={openOrder}><Header /><Hero /><TrustStrip /><MenuSection /><FeaturedSpecial /><Reasons /><Catering /><Reviews /><Location /><FinalCta /><Footer /><StickyOrder /><OrderHandoff message={orderMessage} onClose={() => setOrderMessage(null)} /></OrderContext.Provider>
}
