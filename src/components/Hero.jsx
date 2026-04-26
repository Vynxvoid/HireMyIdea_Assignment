import { motion } from 'framer-motion'

const headlineContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
}

const wordVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, delay, ease: 'easeOut' } },
})

const avatarContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const avatarVariant = {
  hidden: { opacity: 0, x: -6 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
}

const avatars = [
  { name: 'Sarah M', bg: 'C8A882' },
  { name: 'James L', bg: '8FA87A' },
  { name: 'Amy K', bg: 'D4A070' },
  { name: 'David W', bg: '9AABBF' },
]

const headline = ['The', 'Safest', 'Way', 'to', 'Shop', 'for', 'Groceries']

/* Apple logo SVG glyph */
function AppleLogo() {
  return (
    <svg viewBox="0 0 814 1000" fill="currentColor" className="w-[14px] h-[14px] flex-shrink-0">
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.8-165.1-129.6c-75.1-97.7-134.1-261.8-134.1-417.4 0-194.3 127.4-297.5 252.7-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="pt-6 pb-6 px-6 text-center">
      <div className="max-w-3xl mx-auto">

        {/* ── Social proof ── */}
        <motion.div
          className="flex items-center justify-center mb-8"
          variants={avatarContainer}
          initial="hidden"
          animate="show"
        >
          <div className="flex items-center">
            {avatars.map((a, i) => (
              <motion.img
                key={a.name}
                variants={avatarVariant}
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(a.name)}&background=${a.bg}&color=fff&size=80&bold=true&rounded=true`}
                alt={a.name}
                className="w-8 h-8 rounded-full border-[2.5px] border-white object-cover"
                style={{
                  marginLeft: i === 0 ? 0 : '-8px',
                  zIndex: avatars.length - i,
                  position: 'relative',
                }}
              />
            ))}
          </div>
          <motion.p variants={avatarVariant} className="ml-3 text-[13px] text-gray-500 font-normal">
            Trusted by thousands of healthy families
          </motion.p>
        </motion.div>

        {/* ── Headline ── */}
        <motion.h1
          variants={headlineContainer}
          initial="hidden"
          animate="show"
          className="leading-[1.08] mb-6 tracking-tight"
          style={{
            color: '#2D3B1F',
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(2.4rem, 5.5vw, 4rem)',
            letterSpacing: '-0.03em',
          }}
        >
          {headline.map((word, i) => (
            <motion.span key={i} variants={wordVariant} className="inline-block mr-[0.25em]">
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* ── Sub-headline ── */}
        <motion.p
          variants={fadeUp(0.6)}
          initial="hidden"
          animate="show"
          className="text-[14.5px] text-gray-500 leading-[1.6] max-w-md mx-auto mb-8"
        >
          Use the Olive Food Scanner App to Instantly Eliminate
          Harmful Ingredients from Your Family's Diet and Get
          Expert-Backed Food Insights
        </motion.p>

        {/* ── CTA ── */}
        <motion.div
          variants={fadeUp(0.85)}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-white text-[13.5px] font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-all duration-200"
            style={{ backgroundColor: '#2D3B1F' }}
          >
            <AppleLogo />
            Download for iOS
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-gray-700 hover:text-gray-900 transition-colors"
          >
            Join the Olive Community <span className="ml-0.5">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
