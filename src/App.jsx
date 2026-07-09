import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Compass,
  Hammer,
  Droplets,
  FlaskConical,
  HelpCircle,
  Layers3,
  Package,
  Search,
  Shield,
  Sparkles,
  Swords,
  Warehouse,
} from 'lucide-react'
import './App.css'
import { WorldScene } from './components/WorldScene'
import { ModelViewer } from './components/ModelViewer'

const hotspots = [
  { id: 'movement', label: 'Movement', x: '24%', y: '45%', icon: Compass, blurb: 'Sprint, swim, and survive with confidence.' },
  { id: 'inventory', label: 'Inventory', x: '47%', y: '58%', icon: Package, blurb: 'Hotbar and shortcuts that keep you efficient.' },
  { id: 'crafting', label: 'Crafting', x: '69%', y: '38%', icon: Hammer, blurb: 'Core tools, stations, and progression loops.' },
  { id: 'automation', label: 'Automation', x: '35%', y: '16%', icon: Sparkles, blurb: 'Hoppers, comparators, and sorter logic.' },
  { id: 'survival', label: 'Survival', x: '79%', y: '66%', icon: Shield, blurb: 'Health, armor, and hunger on the move.' },
]

const items = [
  { title: 'Crafting Table', category: 'Tools', description: 'Craft advanced gear and unlock your next milestone.', icon: Hammer },
  { title: 'Furnace', category: 'Stations', description: 'Smelt ore and convert items into usable resources.', icon: FlaskConical },
  { title: 'Iron Pickaxe', category: 'Tools', description: 'Break stone, ores, and deep terrain at speed.', icon: Layers3 },
  { title: 'Bucket', category: 'Utility', description: 'Move water, lava, or milk without a full inventory mess.', icon: Droplets },
]

const farms = [
  {
    title: 'Iron Farm',
    summary: 'Compact layout for recurring iron output.',
    details: 'Create a vertical chamber, keep hostiles away, and feed the processing line with hoppers.',
  },
  {
    title: 'Crop Farm',
    summary: 'Reliable food and renewable resources.',
    details: 'Use irrigation, repeated rows, and a daylight harvest loop to keep your stockpile healthy.',
  },
  {
    title: 'Gold Farm',
    summary: 'High-value yield with careful mob control.',
    details: 'Pair a darkened chamber with water channels and a central collection line for stable throughput.',
  },
]

const automation = [
  { title: 'Hoppers', description: 'Move items between containers and stations with simple flow logic.' },
  { title: 'Redstone', description: 'Power mechanisms, timers, and pulse-based automation systems.' },
  { title: 'Comparators', description: 'Read container fullness and refine your item sorting flow.' },
]

const controls = [
  { platform: 'PC', actions: ['W/A/S/D move', 'Shift sprint', 'Space jump', 'E open inventory'] },
  { platform: 'Mobile', actions: ['Move joystick', 'Sprint button', 'Jump button', 'Inventory tap'] },
]

function App() {
  const [activeHotspot, setActiveHotspot] = useState('movement')
  const [search, setSearch] = useState('')
  const [expandedFarm, setExpandedFarm] = useState(0)

  const filteredItems = useMemo(() => {
    const query = search.toLowerCase()
    return items.filter((item) => `${item.title} ${item.category} ${item.description}`.toLowerCase().includes(query))
  }, [search])

  const selectedHotspot = hotspots.find((item) => item.id === activeHotspot)

  const copyCommand = async (command) => {
    try {
      await navigator.clipboard.writeText(command)
    } catch {
      // Clipboard access is optional in this demo.
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(127,210,255,0.16),transparent_45%),linear-gradient(135deg,#08111d_0%,#14233b_45%,#08111d_100%)] text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <motion.header initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} className="glass-panel overflow-hidden rounded-[2rem] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-100">
                <Sparkles size={16} />
                Vibe Coding • Minecraft Technical & Survival Manual
              </div>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Explore a cinematic survival handbook built for your next run.
              </h1>
              <p className="text-base text-slate-300 sm:text-lg">
                Navigate the world like a living hub, then jump into movement, crafting, automation, and mode switching with immersive clarity.
              </p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-slate-950/40 px-4 py-3 text-sm text-slate-300 shadow-2xl shadow-slate-950/30">
              <div className="flex items-center gap-2 font-medium text-cyan-100">
                <Swords size={16} />
                Survival Loop
              </div>
              <p className="mt-2 max-w-xs">Gather, craft, eat, defend, and automate — all in one smooth flow.</p>
            </div>
          </div>
        </motion.header>

        <main className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <motion.section initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} className="glass-panel relative overflow-hidden rounded-[2rem] p-4 sm:p-5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.2),transparent_32%)]" />
            <div className="relative h-[520px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/30">
              <WorldScene />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(130deg,rgba(255,255,255,0.18),transparent_25%,transparent_75%,rgba(255,255,255,0.08))]" />
              {hotspots.map((hotspot) => {
                const Icon = hotspot.icon
                const isActive = activeHotspot === hotspot.id
                return (
                  <motion.button
                    key={hotspot.id}
                    type="button"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveHotspot(hotspot.id)}
                    className={`absolute flex items-center gap-2 rounded-full border px-3 py-2 text-sm backdrop-blur-xl transition ${isActive ? 'border-cyan-300/70 bg-cyan-300/20 text-cyan-50 shadow-lg shadow-cyan-900/40' : 'border-white/15 bg-slate-900/40 text-slate-200 hover:bg-slate-800/60'}`}
                    style={{ left: hotspot.x, top: hotspot.y }}
                  >
                    <Icon size={16} />
                    {hotspot.label}
                  </motion.button>
                )
              })}
              <AnimatePresence mode="wait">
                {selectedHotspot && (
                  <motion.div key={selectedHotspot.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute bottom-4 left-4 right-4 rounded-[1.25rem] border border-white/15 bg-slate-950/65 p-4 shadow-2xl shadow-slate-950/50 backdrop-blur-2xl">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm uppercase tracking-[0.32em] text-cyan-200">Active hotspot</p>
                        <h2 className="mt-1 text-2xl font-semibold">{selectedHotspot.label}</h2>
                      </div>
                      <div className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-cyan-100">
                        {(() => {
                          const Icon = selectedHotspot.icon
                          return <Icon size={20} />
                        })()}
                      </div>
                    </div>
                    <p className="mt-3 max-w-2xl text-sm text-slate-300">{selectedHotspot.blurb}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>

          <motion.aside initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <section className="glass-panel rounded-[2rem] p-5">
              <div className="mb-4 flex items-center gap-2 text-cyan-100">
                <HelpCircle size={18} />
                Modern Core Mechanics
              </div>
              <div className="grid gap-3 text-sm text-slate-300">
                <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-3">
                  <strong className="text-white">Movement:</strong> Walk, sprint, jump, and swim with smoother awareness in the wild.
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-3">
                  <strong className="text-white">Inventory:</strong> Hotbar shortcuts and quick swaps keep survival loops fast.
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-3">
                  <strong className="text-white">Survival:</strong> Hunger, health, and armor are your pacing tools — not just stats.
                </div>
              </div>
            </section>

            <section className="glass-panel rounded-[2rem] p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-cyan-100">
                  <Search size={18} />
                  Item Encyclopedia
                </div>
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search items" className="w-36 rounded-full border border-white/10 bg-slate-950/50 px-3 py-2 text-sm text-slate-100 outline-none" />
              </div>
              <div className="grid gap-3">
                {filteredItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <motion.div key={item.title} layout className="rounded-2xl border border-white/10 bg-slate-950/35 p-3">
                      <div className="flex items-center gap-3">
                        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-2 text-cyan-100">
                          <Icon size={16} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{item.title}</p>
                          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.category}</p>
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-slate-300">{item.description}</p>
                    </motion.div>
                  )
                })}
              </div>
            </section>
          </motion.aside>
        </main>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-[2rem] p-5">
            <div className="mb-4 flex items-center gap-2 text-cyan-100">
              <Warehouse size={18} />
              Farming Catalogue
            </div>
            <div className="grid gap-3">
              {farms.map((farm, index) => {
                const isExpanded = expandedFarm === index
                return (
                  <motion.div key={farm.title} layout className="rounded-[1.3rem] border border-white/10 bg-slate-950/40 p-3">
                    <button type="button" onClick={() => setExpandedFarm(isExpanded ? -1 : index)} className="flex w-full items-center justify-between text-left">
                      <div>
                        <p className="text-base font-semibold text-white">{farm.title}</p>
                        <p className="text-sm text-slate-400">{farm.summary}</p>
                      </div>
                      <span className="text-cyan-200">{isExpanded ? '−' : '+'}</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <div className="mt-3 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-sm text-slate-300">
                            {farm.details}
                          </div>
                          <div className="mt-3 h-32 rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(65,134,144,0.4),transparent_70%),linear-gradient(135deg,#0e1a2c,#162b3f)]">
                            <div className="flex h-full items-center justify-center text-sm text-cyan-100">
                              3D build diagram • {farm.title}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          </motion.section>

          <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-[2rem] p-5">
            <div className="mb-4 flex items-center gap-2 text-cyan-100">
              <Layers3 size={18} />
              Automation Cookbook
            </div>
            <div className="grid gap-3">
              {automation.map((item) => (
                <div key={item.title} className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 p-3">
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <ModelViewer mode="sorter" />
            </div>
          </motion.section>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-[2rem] p-5">
            <div className="mb-4 flex items-center gap-2 text-cyan-100">
              <Compass size={18} />
              Controls Mapping
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {controls.map((control) => (
                <div key={control.platform} className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 p-3">
                  <p className="font-semibold text-white">{control.platform}</p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-300">
                    {control.actions.map((action) => (
                      <li key={action} className="flex items-start gap-2">
                        <span className="mt-1 text-cyan-200">•</span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-[2rem] p-5">
            <div className="mb-4 flex items-center gap-2 text-cyan-100">
              <Sparkles size={18} />
              3D Model Viewer
            </div>
            <ModelViewer mode="block" />
            <div className="mt-3 rounded-[1.2rem] border border-white/10 bg-slate-950/35 p-3 text-sm text-slate-300">
              Inspect a polished showcase block with reflective materials and rotate the scene to reveal its form.
            </div>
          </motion.section>
        </section>

        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-[2rem] p-5">
          <div className="mb-4 flex items-center gap-2 text-cyan-100">
            <Shield size={18} />
            Game Mode Toggle Interface
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 p-4 text-sm text-slate-300">
              <p className="font-semibold text-white">Survival Mode</p>
              <p className="mt-2">/gamemode survival</p>
              <button type="button" className="mt-3 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-cyan-100" onClick={() => copyCommand('/gamemode survival')}>Copy Command</button>
            </div>
            <div className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 p-4 text-sm text-slate-300">
              <p className="font-semibold text-white">Creative Mode</p>
              <p className="mt-2">/gamemode creative</p>
              <button type="button" className="mt-3 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-cyan-100" onClick={() => copyCommand('/gamemode creative')}>Copy Command</button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default App
