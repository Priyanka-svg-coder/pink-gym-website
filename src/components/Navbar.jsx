
import { useState } from 'react'
import { Menu, X, Dumbbell, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

const links = [
  ['Home', '#home'],
  ['About Us', '#about'],
  ['Programs', '#programs'],
  ['Trainers', '#trainers'],
  ['Pricing', '#membership'],
  ['Gallery', '#gallery'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 w-full z-50
      bg-white/95 backdrop-blur-xl border-b border-pink-100
      shadow-[0_5px_25px_rgba(190,50,110,0.07)]">

      <div className="max-w-[1500px] mx-auto px-5 md:px-10
        h-[78px] flex items-center justify-between">

        <a href="#home" className="flex items-center gap-3">
          <Dumbbell size={39}
            strokeWidth={2.5}
            className="text-[#D41468]" />
          <div className="leading-none">
            <div className="text-[27px] font-black tracking-tight
              text-[#211923]">
              <span className="text-[#D41468]">Pink</span> Gym
            </div>
            <div className="text-[10px] tracking-[3px]
              font-bold text-[#8A6376] mt-1">
              FITNESS & WELLNESS
            </div>
          </div>
        </a>

        <nav className="hidden xl:flex items-center gap-8">
          {links.map(([name, href], i) => (
            <a key={name} href={href}
              className={`relative py-3 text-[15px] font-semibold
              transition-colors group
              ${i === 0 ? 'text-[#D41468]' : 'text-[#30242B] hover:text-[#D41468]'}`}>
              {name}
              <span className={`absolute bottom-0 left-0 h-[2px]
                bg-[#D41468] transition-all duration-300
                ${i === 0 ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </a>
          ))}
        </nav>

        <a href="#contact"
          className="hidden md:flex items-center gap-2
          bg-[#E41470] text-white px-6 py-3 rounded-full
          font-bold shadow-lg shadow-pink-200
          hover:bg-[#B90D59] hover:-translate-y-1
          hover:shadow-xl transition-all">
          Enquire Now <ArrowUpRight size={19} />
        </a>

        <button onClick={() => setOpen(!open)}
          className="xl:hidden p-2 text-[#D41468]"
          aria-label="Toggle navigation">
          {open ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="xl:hidden bg-white border-t border-pink-100
          px-6 py-5 shadow-xl flex flex-col gap-4">
          {links.map(([name, href]) => (
            <a key={name} href={href}
              onClick={() => setOpen(false)}
              className="font-semibold text-[#382431]
              hover:text-[#D41468]">
              {name}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            className="bg-[#D41468] text-white text-center
            rounded-full py-3 font-bold">
            Enquire Now
          </a>
        </motion.nav>
      )}
    </header>
  )
}
