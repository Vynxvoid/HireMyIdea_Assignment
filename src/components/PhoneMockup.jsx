import { motion } from 'framer-motion'

const floatVariant = {
  initial: { y: 50, opacity: 0 },
  animate: {
    y: [0, -10, 0],
    opacity: 1,
    transition: {
      opacity: { duration: 0.6, ease: 'easeOut' },
      y: {
        delay: 0.6,
        duration: 3.2,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'easeInOut',
      },
    },
  },
}

export default function PhoneMockup() {
  return (
    <section className="flex justify-center items-start pt-4 pb-0 overflow-visible">
      <div className="relative flex items-center justify-center w-full max-w-[600px]">

        {/* ── Left ghost card ── */}
        <div className="absolute left-4 md:left-16 hidden md:block">
          <div
            className="w-[100px] h-[160px] rounded-2xl opacity-30"
            style={{ backgroundColor: '#d8dbd0' }}
          />
        </div>

        {/* ── Right ghost card ── */}
        <div className="absolute right-4 md:right-16 hidden md:block">
          <div
            className="w-[100px] h-[160px] rounded-2xl opacity-30"
            style={{ backgroundColor: '#d8dbd0' }}
          />
        </div>

        {/* ── Main phone ── */}
        <motion.div
          variants={floatVariant}
          initial="initial"
          animate="animate"
          className="relative z-10 w-[260px] bg-white border border-gray-200 overflow-hidden"
          style={{
            borderRadius: '36px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.12), 0 4px 20px rgba(0,0,0,0.06)',
          }}
        >
          {/* ─ Notch ─ */}
          <div className="flex justify-center pt-3 pb-1.5">
            <div className="w-[80px] h-[22px] bg-black rounded-full" />
          </div>

          {/* ─ Grocery shelf area ─ */}
          <div className="relative mx-3 rounded-xl overflow-hidden" style={{ height: '115px' }}>
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(150deg, #bcd4a0 0%, #cce0b8 30%, #d8e4c8 60%, #e0e8d4 100%)',
              }}
            />
            {/* Product images overlay */}
            <div className="absolute inset-0 flex items-end justify-center gap-1.5 px-3 pb-2">
              <div className="w-10 h-12 rounded-md bg-amber-100/70 flex items-center justify-center text-lg shadow-sm">🫙</div>
              <div className="w-12 h-14 rounded-md bg-green-100/80 flex items-center justify-center text-xl shadow-sm border border-green-200/50">🥫</div>
              <div className="w-10 h-12 rounded-md bg-amber-100/70 flex items-center justify-center text-lg shadow-sm">🍯</div>
            </div>
            {/* Carousel dots */}
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
              <span className="w-1 h-1 rounded-full bg-gray-400/60" />
              <span className="w-1 h-1 rounded-full bg-gray-700/70" />
              <span className="w-1 h-1 rounded-full bg-gray-400/60" />
            </div>
          </div>

          {/* ─ Product info card ─ */}
          <div className="mx-3 mt-2 px-3 py-2.5">
            <div className="flex items-start gap-2.5">
              <div
                className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-base"
                style={{ backgroundColor: '#E6D8C2' }}
              >
                🍪
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-gray-900 leading-tight">
                  Fig and Olive Crackers, Fig and Olive
                </p>
                <p className="text-[9px] text-gray-400 mt-0.5">Lesley Stowe</p>
              </div>
            </div>

            {/* Score row */}
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-1.5">
                <span className="w-[6px] h-[6px] rounded-full bg-red-500 flex-shrink-0" />
                <span className="text-[11px] font-bold text-gray-800">46/100</span>
                <span className="text-[9px] text-red-500 font-semibold">Avoid</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-[11px]">
                <span className="cursor-pointer hover:text-red-400">♡</span>
                <span className="cursor-pointer hover:text-gray-600">↗</span>
              </div>
            </div>
          </div>

          {/* ─ Divider ─ */}
          <div className="mx-5 border-t border-gray-100" />

          {/* ─ Oliver Says ─ */}
          <div className="mx-3 px-3 py-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="text-sm">🫒</span>
              <span className="text-[10px] font-bold text-gray-800">Oliver Says:</span>
            </div>
            <p className="text-[8.5px] text-gray-500 leading-[1.5]">
              "This product's low score mainly comes from the
              processed sugars, like honey and brown sugar, which
              can impact your family's health when consumed
              frequently, especially for kids who are still
              developing. Additionally, there are several additives
              that aren't ideal for your goal of avoiding processed
              foods, making this a choice to consider more
              carefully."
            </p>
          </div>

          {/* ─ Breakdown ─ */}
          <div className="text-center pt-0.5 pb-4">
            <span className="text-[10px] text-gray-500 font-semibold">Breakdown</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
