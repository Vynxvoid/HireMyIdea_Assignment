import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Solutions', dropdown: true },
  { label: 'Features', dropdown: false },
  { label: 'Pricing', dropdown: false },
  { label: 'Blog', dropdown: true },
  { label: 'Restaurants', dropdown: false },
  { label: 'Food', dropdown: true },
]

function ChevronDown() {
  return (
    <svg className="w-3 h-3 opacity-50 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex items-center justify-between px-10 py-5"
    >
      {/* ── Logo ── */}
      <a href="#" className="flex items-center gap-0 no-underline select-none">
        <OliveLogo />
        <span
          style={{
            color: '#4A5E2F',
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 800,
            fontSize: '1.6rem',
            letterSpacing: '-0.03em',
            lineHeight: 1,
          }}
        >
          live
        </span>
      </a>

      {/* ── Center nav links ── */}
      <ul className="hidden lg:flex items-center gap-7 list-none">
        {navLinks.map((link) => (
          <li key={link.label}>
            <a href="#" className="flex items-center text-[13.5px] font-medium text-gray-600 hover:text-gray-900 transition-colors duration-150">
              {link.label}
              {link.dropdown && <ChevronDown />}
            </a>
          </li>
        ))}
      </ul>

      {/* ── Right side ── */}
      <div className="flex items-center gap-5">
        <a href="#" className="text-[13.5px] font-medium text-gray-600 hover:text-gray-900 transition-colors">
          Sign in
        </a>
        <a
          href="#"
          className="flex items-center gap-1.5 text-[13.5px] font-semibold text-white px-5 py-2 rounded-full hover:opacity-90 transition-all duration-200"
          style={{ backgroundColor: '#2D3B1F' }}
        >
          Get Olive <span className="ml-0.5">→</span>
        </a>
      </div>
    </motion.nav>
  )
}

/* ── Olive mascot logo — green face with "Ö" style ── */
function OliveLogo() {
  return (
    <svg width="40" height="40" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main olive / "O" shape */}
      <ellipse cx="22" cy="28" rx="14" ry="16" fill="#6B8C28" />
      {/* Lighter inner ellipse for depth */}
      <ellipse cx="20" cy="25" rx="6" ry="8" fill="#82A832" opacity="0.35" />
      {/* Left eye */}
      <circle cx="18" cy="27" r="2" fill="#2D4A0E" />
      <circle cx="18.7" cy="26.3" r="0.6" fill="white" />
      {/* Right eye */}
      <circle cx="27" cy="27" r="2" fill="#2D4A0E" />
      <circle cx="27.7" cy="26.3" r="0.6" fill="white" />
      {/* Smile */}
      <path d="M19 32 Q22.5 36 27 32" stroke="#2D4A0E" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      {/* Stem */}
      <path d="M22 12 Q25 6 33 3" stroke="#6B8C28" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Leaf */}
      <ellipse cx="33" cy="4" rx="6" ry="3" fill="#82A832" transform="rotate(-25 33 4)" />
    </svg>
  )
}
