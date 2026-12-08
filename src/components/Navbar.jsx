
import { useState } from 'react'
import { Menu, X, ArrowUpRight, Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'
import Logo from './Logo'
import { setTheme, useIsDark } from '../useTheme'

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
  const dark = useIsDark()

  return (
    <header className="fixed top-0 left-0 w-full z-50
      bg-[var(--overlay)] backdrop-blur-xl border-b border-[var(--line)]
      shadow-[0_5px_25px_rgba(236,72,153,0.07)]">

      <div className="max-w-[1500px] mx-auto px-5 md:px-10
        h-[78px] flex items-center justify-between">

        <a href="#home" aria-label="Pink Gym home" className="pt-2">
          <Logo className="text-[28px] sm:text-[32px]" />
        </a>

        <nav className="hidden xl:flex items-center gap-8">
          {links.map(([name, href], i) => (
            <a key={name} href={href}
              className={`relative py-3 text-[15px] font-semibold
              transition-colors group
              ${i === 0 ? 'text-[#EC4899]' : 'text-[var(--heading)] hover:text-[#EC4899]'}`}>
              {name}
              <span className={`absolute bottom-0 left-0 h-[2px]
                bg-[#EC4899] transition-all duration-300
                ${i === 0 ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setTheme(!dark)}
            aria-label={dark ? 'Switch to light mode' : 'Switch to night mode'}
            title={dark ? 'Light mode' : 'Night mode'}
            className="flex h-10 w-10 items-center justify-center rounded-full
            border border-[var(--line)] bg-[var(--card)] text-[#EC4899]
            transition-colors hover:border-[#EC4899]"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <a href="#contact"
            className="hidden md:flex items-center gap-2
            bg-[#EC4899] text-white px-6 py-3 rounded-full
            font-bold shadow-lg shadow-pink-500/20
            hover:bg-[#DB2777] hover:-translate-y-1
            hover:shadow-xl transition-all">
            Enquire Now <ArrowUpRight size={19} />
          </a>

          <button onClick={() => setOpen(!open)}
            className="xl:hidden p-2 text-[#EC4899]"
            aria-label="Toggle navigation">
            {open ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="xl:hidden bg-[var(--card)] border-t border-[var(--line)]
          px-6 py-5 shadow-xl flex flex-col gap-4">
          {links.map(([name, href]) => (
            <a key={name} href={href}
              onClick={() => setOpen(false)}
              className="font-semibold text-[var(--heading)]
              hover:text-[#EC4899]">
              {name}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            className="bg-[#EC4899] text-white text-center
            rounded-full py-3 font-bold">
            Enquire Now
          </a>
        </motion.nav>
      )}
    </header>
  )
}
