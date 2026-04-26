import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PhoneMockup from './components/PhoneMockup'

export default function App() {
  return (
    <div className="min-h-screen flex justify-center px-4 py-4">
      {/* ─── Single large rounded container ─── */}
      <div
        className="w-full max-w-[1200px] relative overflow-visible"
        style={{
          backgroundColor: '#EDEFE5',
          borderRadius: '28px',
        }}
      >
        <Navbar />
        <Hero />
        {/* Phone mockup overflows the bottom edge of the container */}
        <div className="relative" style={{ paddingBottom: '220px' }}>
          <PhoneMockup />
        </div>
      </div>
    </div>
  )
}
