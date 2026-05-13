import { useState, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Menu, X, Phone, Mail, MapPin, ArrowRight, ChevronRight,
  Factory, Cog, Shield, Truck, Award, Users, Wrench,
  CheckCircle2, Clock, Zap, Target, BarChart3, Layers,
  Package, Hammer, Gauge, Building2, FlaskConical, Send,
  Facebook, Linkedin, Twitter, Instagram, Youtube, ArrowUpRight,
  Play, Star, Quote, IndianRupee, Timer, Globe2
} from 'lucide-react'

// Data
const company = {
  name: "Bharat Industries",
  tagline: "Engineering India's Manufacturing Future",
  phone: "1234567890",
  email: "noemail@gmail.com",
  addresses: [
    "Plant 1: MIDC Chakan, Pune, Maharashtra 410501",
    "Plant 2: GIDC Vatva, Ahmedabad, Gujarat 382445",
    "Plant 3: SIPCOT Oragadam, Chennai, Tamil Nadu 602105"
  ],
  founded: 1998,
  employees: 1200,
}

const stats = [
  { value: 27, suffix: "+", label: "Years of Excellence", icon: Clock },
  { value: 500, suffix: "+", label: "Industrial Clients", icon: Building2 },
  { value: 3, suffix: "", label: "Manufacturing Plants", icon: Factory },
  { value: 15, suffix: "M+", label: "Units Produced", icon: Package },
]

const services = [
  {
    id: "industrial-manufacturing",
    title: "Industrial Manufacturing",
    desc: "End-to-end production of precision components for automotive, aerospace, and heavy engineering sectors with ISO 9001:2015 certified processes.",
    image: "/images/hero-factory.jpg",
    icon: Factory,
    features: ["CNC & VMC Machining", "Sheet Metal Fabrication", "Welding & Assembly", "Volume Production"]
  },
  {
    id: "steel-fabrication",
    title: "Steel Fabrication",
    desc: "Heavy-duty structural steel fabrication for infrastructure, warehouses, and industrial buildings with 5000 MT monthly capacity.",
    image: "/images/steel-plant.jpg",
    icon: Hammer,
    features: ["Structural Beams", "Platform Fabrication", "Custom Jigs", "On-site Erection"]
  },
  {
    id: "cnc-machining",
    title: "CNC Machining",
    desc: "High-precision CNC turning and milling with tolerances up to ±0.01mm across 42 advanced machines.",
    image: "/images/cnc-machining.jpg",
    icon: Cog,
    features: ["5-Axis Machining", "Turn-Mill Centers", "EDM Wire Cut", "Prototype to Production"]
  },
  {
    id: "product-assembly",
    title: "Product Assembly",
    desc: "Complete electromechanical assembly lines with testing and quality validation for OEMs.",
    image: "/images/factory-workers.jpg",
    icon: Layers,
    features: ["Line Assembly", "Functional Testing", "Poka-Yoke Systems", "Traceability"]
  },
  {
    id: "industrial-automation",
    title: "Industrial Automation",
    desc: "Design and integration of PLC, SCADA, and robotic automation for Indian factories.",
    image: "/images/engineers.jpg",
    icon: Zap,
    features: ["PLC Programming", "Robotic Cells", "Vision Systems", "Industry 4.0"]
  },
  {
    id: "packaging-solutions",
    title: "Packaging Solutions",
    desc: "Industrial packaging for export, including wooden crates, VCI packaging, and seaworthy packing.",
    image: "/images/warehouse.jpg",
    icon: Package,
    features: ["Export Packing", "VCI Protection", "Custom Crates", "Labeling"]
  },
  {
    id: "quality-testing",
    title: "Quality Testing",
    desc: "NABL accredited lab with CMM, spectrometers, and material testing for complete validation.",
    image: "/images/quality-inspection.jpg",
    icon: FlaskConical,
    features: ["CMM Inspection", "Material Testing", "NDT Services", "PPAP Documentation"]
  },
  {
    id: "logistics-support",
    title: "Logistics Support",
    desc: "Pan-India logistics with dedicated fleet and 3PL partners for JIT delivery.",
    image: "/images/logistics.jpg",
    icon: Truck,
    features: ["JIT Delivery", "Pan-India Network", "Export Handling", "Warehousing"]
  },
]

const products = [
  {
    id: "steel-structures",
    name: "Engineered Steel Structures",
    category: "Fabrication",
    image: "/images/products-steel.jpg",
    specs: { capacity: "5000 MT/month", material: "IS 2062 E250/E350", finish: "Hot Dip Galvanized" },
    desc: "Pre-engineered buildings, mezzanines, and heavy structures for Indian industries."
  },
  {
    id: "precision-pipes",
    name: "Precision Seamless Pipes",
    category: "Piping",
    image: "/images/pipes.jpg",
    specs: { sizes: "15NB to 400NB", grades: "MS, SS 304/316", standards: "ASTM, IS" },
    desc: "High-pressure piping solutions for oil, gas, and process industries."
  },
  {
    id: "machined-components",
    name: "CNC Machined Components",
    category: "Machining",
    image: "/images/machinery-parts.jpg",
    specs: { tolerance: "±0.01mm", volume: "1 to 100,000", materials: "Alloy Steel, Aluminium" },
    desc: "Automotive and hydraulic components manufactured to global standards."
  },
  {
    id: "industrial-tools",
    name: "Industrial Tooling & Jigs",
    category: "Tooling",
    image: "/images/industrial-tools.jpg",
    specs: { type: "Press Tools, Fixtures", life: "1M+ cycles", design: "In-house CAD/CAM" },
    desc: "Custom jigs, fixtures, and press tools for high-volume production."
  },
  {
    id: "safety-equipment",
    name: "Industrial Safety Equipment",
    category: "Safety",
    image: "/images/safety-equipment.jpg",
    specs: { compliance: "IS 9473, EN 166", range: "50+ SKUs", certification: "BIS Approved" },
    desc: "Made-in-India PPE for manufacturing workforce safety."
  },
  {
    id: "construction-materials",
    name: "Construction & Infrastructure",
    category: "Infrastructure",
    image: "/images/construction.jpg",
    specs: { products: "Gratings, Handrails", capacity: "1000 MT/month", galvanizing: "In-house" },
    desc: "Complete range for industrial construction projects across India."
  },
]

const projects = [
  { id: 1, title: "Tata Motors Chakan Line", location: "Pune", year: "2023", image: "/images/hero-factory.jpg", value: "₹42 Cr" },
  { id: 2, title: "Adani Mundra Conveyor Structure", location: "Gujarat", year: "2022", image: "/images/steel-plant.jpg", value: "₹28 Cr" },
  { id: 3, title: "Ashok Leyland Assembly Cells", location: "Chennai", year: "2023", image: "/images/factory-workers.jpg", value: "₹18 Cr" },
  { id: 4, title: "L&T Hazira Fabrication", location: "Gujarat", year: "2021", image: "/images/infrastructure.jpg", value: "₹65 Cr" },
]

const certifications = [
  { name: "ISO 9001:2015", desc: "Quality Management", icon: Award },
  { name: "ISO 14001:2015", desc: "Environmental Management", icon: Shield },
  { name: "ISO 45001:2018", desc: "Occupational Health & Safety", icon: Users },
  { name: "IATF 16949", desc: "Automotive Quality", icon: Cog },
  { name: "Make in India", desc: "Certified Manufacturer", icon: IndianRupee },
  { name: "CE Marking", desc: "European Conformity", icon: Globe2 },
]

const team = [
  { name: "Rajesh Patil", role: "Managing Director", exp: "28 years", image: "/images/team-1.jpg" },
  { name: "Anita Deshmukh", role: "VP Operations", exp: "22 years", image: "/images/team-3.jpg" },
  { name: "Vikram Singh", role: "Head Engineering", exp: "19 years", image: "/images/team-2.jpg" },
  { name: "Priya Sharma", role: "Quality Head", exp: "16 years", image: "/images/team-4.jpg" },
]

const testimonials = [
  { name: "Sanjay Mehta", company: "Mahindra & Mahindra", text: "Bharat Industries delivered 2.4 lakh precision parts with zero PPM defects. Their Pune plant is world-class.", rating: 5 },
  { name: "Arjun Reddy", company: "BHEL Hyderabad", text: "Steel fabrication for our power plant was completed 3 weeks ahead of schedule. Exceptional project management.", rating: 5 },
  { name: "Kavita Joshi", company: "Godrej Industries", text: "Their automation team transformed our assembly line. 40% productivity increase in 6 months.", rating: 5 },
]

const blogs = [
  { id: 1, title: "India's Manufacturing PLI Scheme: Opportunities for MSMEs", date: "15 Jan 2024", image: "/images/engineers.jpg", category: "Policy" },
  { id: 2, title: "Implementing Industry 4.0 in Indian Factories on a Budget", date: "3 Dec 2023", image: "/images/cnc-machining.jpg", category: "Automation" },
  { id: 3, title: "Quality 4.0: How Indian Manufacturers Are Competing Globally", date: "21 Nov 2023", image: "/images/quality-inspection.jpg", category: "Quality" },
]

// Components
function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/products", label: "Products" },
    { to: "/infrastructure", label: "Infrastructure" },
    { to: "/projects", label: "Projects" },
    { to: "/contact", label: "Contact" },
  ]

  return (
    <>
      <div className="fixed top-0 inset-x-0 z-[60] bg-[#050709]/90 backdrop-blur-xl border-b border-white/5">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 grid place-items-center shadow-lg shadow-amber-500/20">
              <Factory className="size-5 text-black" />
            </div>
            <div>
              <div className="font-bold text-white tracking-tight leading-none text-[17px]">BHARAT INDUSTRIES</div>
              <div className="text-[10px] text-amber-400/80 tracking-widest font-medium">ESTD 1998 • PUNE</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <Link key={l.to} to={l.to} className="px-4 py-2 text-[14px] text-zinc-300 hover:text-white transition rounded-lg hover:bg-white/5">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href={`tel:${company.phone}`} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-zinc-200 hover:bg-white/10 transition">
              <Phone className="size-4 text-amber-400" />
              <span className="text-sm font-medium">+91 {company.phone}</span>
            </a>
            <Link to="/contact" className="px-4 py-2.5 rounded-xl bg-amber-500 text-black font-semibold text-sm hover:bg-amber-400 transition shadow-lg shadow-amber-500/20">
              Get Quote
            </Link>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden size-10 grid place-items-center rounded-xl bg-white/5 border border-white/10">
            {open ? <X className="size-5 text-white" /> : <Menu className="size-5 text-white" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25 }} className="absolute right-0 top-0 bottom-0 w-[320px] bg-[#0B0F14] border-l border-white/10 p-6">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                  <span className="font-bold text-white">Menu</span>
                  <button onClick={() => setOpen(false)} className="size-8 grid place-items-center rounded-lg bg-white/5">
                    <X className="size-4 text-white" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {links.map(l => (
                    <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="flex items-center justify-between px-4 py-3 rounded-xl text-zinc-300 hover:text-white hover:bg-white/5 transition">
                      {l.label}
                      <ChevronRight className="size-4 opacity-50" />
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto pt-6 border-t border-white/10">
                  <a href={`tel:${company.phone}`} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-500 text-black font-semibold">
                    <Phone className="size-4" />
                    Call Now
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`h-[68px] ${scrolled ? '' : ''}`} />
    </>
  )
}

function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/5 bg-[#050709]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.08),transparent_60%)]" />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 grid place-items-center">
                <Factory className="size-6 text-black" />
              </div>
              <div>
                <div className="font-bold text-white text-xl tracking-tight">BHARAT INDUSTRIES</div>
                <div className="text-xs text-amber-400/80 tracking-widest">PREMIUM MANUFACTURING</div>
              </div>
            </div>
            <p className="text-zinc-400 leading-relaxed max-w-md">
              India's trusted manufacturing partner since 1998. Three state-of-the-art plants across Pune, Ahmedabad, and Chennai delivering precision engineering for automotive, infrastructure, and heavy engineering sectors.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[Facebook, Linkedin, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="size-9 grid place-items-center rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-amber-400 hover:border-amber-400/30 transition">
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {["About Us", "Infrastructure", "Certifications", "Careers", "Blog"].map(item => (
                <li key={item}><Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-amber-400 transition">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {services.slice(0,5).map(s => (
                <li key={s.id}><Link to={`/services/${s.id}`} className="hover:text-amber-400 transition">{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-3">
                <MapPin className="size-4 mt-0.5 text-amber-400 shrink-0" />
                <span>{company.addresses[0]}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-amber-400" />
                <a href={`tel:${company.phone}`} className="hover:text-white transition">+91 {company.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-amber-400" />
                <a href={`mailto:${company.email}`} className="hover:text-white transition">{company.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© 2024 Bharat Industries Pvt. Ltd. All rights reserved. CIN: U27100PN1998PTC012345</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-300 transition">Privacy</a>
            <a href="#" className="hover:text-zinc-300 transition">Terms</a>
            <a href="#" className="hover:text-zinc-300 transition">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0
        const duration = 2000
        const increment = value / (duration / 16)
        const timer = setInterval(() => {
          start += increment
          if (start >= value) {
            setCount(value)
            clearInterval(timer)
          } else {
            setCount(Math.floor(start))
          }
        }, 16)
        observer.disconnect()
      }
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return <span ref={ref}>{count}{suffix}</span>
}

// Pages
function HomePage() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 150])
  const y2 = useTransform(scrollY, [0, 500], [0, -100])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <div className="bg-[#030712] text-white overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center">
        <div className="absolute inset-0">
          <img src="/images/hero-factory.jpg" alt="Bharat Industries Factory" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/80 via-[#030712]/70 to-[#030712]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#030712_80%)]" />
        </div>

        <motion.div style={{ y: y1, opacity }} className="absolute top-20 right-[10%] hidden xl:block">
          <div className="relative">
            <div className="absolute -inset-6 bg-amber-500/20 rounded-full blur-3xl" />
            <img src="/images/steel-plant.jpg" alt="" className="relative w-[280px] h-[180px] object-cover rounded-2xl border border-white/10 shadow-2xl" />
          </div>
        </motion.div>

        <motion.div style={{ y: y2 }} className="absolute bottom-20 left-[5%] hidden xl:block">
          <div className="relative">
            <div className="absolute -inset-4 bg-orange-600/20 rounded-full blur-2xl" />
            <img src="/images/cnc-machining.jpg" alt="" className="relative w-[200px] h-[140px] object-cover rounded-xl border border-white/10 shadow-xl" />
          </div>
        </motion.div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 backdrop-blur-md mb-6">
              <div className="size-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs font-medium tracking-wider text-amber-200 uppercase">Make in India • ISO Certified • 27 Years</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-[clamp(40px,7vw,84px)] font-black leading-[0.85] tracking-[-0.02em]">
              <span className="block text-white">INDIA'S PREMIUM</span>
              <span className="block mt-2 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">MANUFACTURING</span>
              <span className="block mt-2 text-zinc-300">POWERHOUSE</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-8 text-[18px] sm:text-[20px] leading-relaxed text-zinc-300 max-w-2xl">
              Precision engineering, steel fabrication, and industrial automation from our 3 plants in Pune, Ahmedabad, and Chennai. Trusted by 500+ Indian and global OEMs.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className="group relative px-8 py-4 bg-amber-500 text-black font-bold rounded-2xl overflow-hidden transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-amber-500/25">
                <span className="relative z-10 flex items-center gap-2">
                  Request Factory Tour
                  <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
              <Link to="/products" className="px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 text-white font-semibold rounded-2xl hover:bg-white/10 transition flex items-center gap-2">
                <Play className="size-4" />
                View Capabilities
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="group relative">
                  <div className="absolute -inset-3 bg-gradient-to-b from-white/[0.07] to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition" />
                  <div className="relative bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-2xl p-5 hover:bg-white/[0.05] hover:border-white/20 transition">
                    <stat.icon className="size-5 text-amber-400 mb-3" />
                    <div className="text-[32px] font-black leading-none text-white">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="mt-1.5 text-[12px] text-zinc-400 font-medium uppercase tracking-wide">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#030712] to-transparent" />
      </section>

      {/* Trusted By */}
      <section className="relative border-y border-white/5 bg-white/[0.01] backdrop-blur-3xl">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-8 opacity-60">
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-medium">Trusted by India's Leaders</span>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4 text-zinc-500 font-semibold tracking-wide">
              {["TATA MOTORS", "MAHINDRA", "BHEL", "L&T", "ASHOK LEYLAND", "GODREJ"].map(name => (
                <span key={name} className="text-sm">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="relative py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(245,158,11,0.08),transparent_50%)]" />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="h-px w-12 bg-amber-500/50" />
                <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">About Bharat Industries</span>
              </div>
              <h2 className="text-[clamp(32px,5vw,56px)] font-black leading-[1.1] tracking-tight">
                Building India’s
                <span className="block text-zinc-500">industrial backbone since 1998</span>
              </h2>
              <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-zinc-300">
                <p>
                  Started in a 5,000 sq ft workshop in Pune's Bhosari MIDC, Bharat Industries is today a ₹340 crore manufacturing group with 1,200+ engineers, technicians, and skilled workers across three integrated plants.
                </p>
                <p>
                  We specialize in high-mix, low-to-medium volume precision manufacturing for India's automotive, energy, and infrastructure sectors — with a rejection rate of less than 50 PPM.
                </p>
              </div>
              <div className="mt-10 grid sm:grid-cols-3 gap-6">
                {[
                  { icon: Target, title: "Mission", desc: "Make Indian manufacturing globally competitive" },
                  { icon: Gauge, title: "Capacity", desc: "42 CNC machines, 5000 MT fabrication" },
                  { icon: Shield, title: "Quality", desc: "Zero-defect culture, NABL lab" },
                ].map(item => (
                  <div key={item.title} className="group">
                    <div className="size-11 rounded-xl bg-white/5 border border-white/10 grid place-items-center mb-3 group-hover:bg-amber-500/10 group-hover:border-amber-500/30 transition">
                      <item.icon className="size-5 text-amber-400" />
                    </div>
                    <div className="font-semibold text-white">{item.title}</div>
                    <div className="text-sm text-zinc-400 mt-1">{item.desc}</div>
                  </div>
                ))}
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 mt-10 text-amber-400 font-semibold hover:gap-3 transition-all">
                Our full story <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <div className="absolute -inset-6 bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-[2.5rem] blur-3xl" />
                <div className="relative grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="relative overflow-hidden rounded-3xl border border-white/10">
                      <img src="/images/factory-workers.jpg" alt="Indian workers" className="w-full h-[280px] object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="text-xs text-amber-300 font-medium">Pune Plant</div>
                        <div className="text-white font-semibold">Assembly Line</div>
                      </div>
                    </div>
                    <div className="relative overflow-hidden rounded-3xl border border-white/10">
                      <img src="/images/office-meeting.jpg" alt="Engineers" className="w-full h-[200px] object-cover" />
                    </div>
                  </div>
                  <div className="pt-12">
                    <div className="relative overflow-hidden rounded-3xl border border-white/10">
                      <img src="/images/engineers.jpg" alt="Indian engineers" className="w-full h-[360px] object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="text-xs text-amber-300 font-medium">Design Center</div>
                        <div className="text-white font-semibold">45+ Engineers</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative py-24 sm:py-32 border-t border-white/5">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-8 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="h-px w-12 bg-amber-500/50" />
                <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">Core Capabilities</span>
              </div>
              <h2 className="text-[clamp(32px,5vw,56px)] font-black leading-[1.1] tracking-tight">End-to-end manufacturing<br/>under one roof</h2>
            </div>
            <Link to="/services" className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition text-sm font-medium">
              All Services <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => (
              <Link key={service.id} to={`/services/${service.id}`} className="group relative">
                <div className="absolute -inset-[1px] bg-gradient-to-b from-white/20 to-transparent rounded-[1.7rem] opacity-0 group-hover:opacity-100 transition duration-500 blur" />
                <div className="relative h-full bg-[#0B0F14]/80 backdrop-blur-2xl border border-white/10 rounded-[1.5rem] overflow-hidden hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-1">
                  <div className="relative h-[200px] overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/60 to-transparent" />
                    <div className="absolute top-4 left-4 size-10 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 grid place-items-center">
                      <service.icon className="size-5 text-amber-400" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-[19px] font-bold text-white group-hover:text-amber-400 transition">{service.title}</h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-400 line-clamp-2">{service.desc}</p>
                    <div className="mt-4 flex items-center gap-1.5 text-xs text-amber-400 font-medium opacity-0 group-hover:opacity-100 transition">
                      Explore <ArrowUpRight className="size-3.5" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="relative py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(245,158,11,0.06),transparent_50%)]" />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="h-px w-12 bg-amber-500/50" />
              <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">Products</span>
            </div>
            <h2 className="text-[clamp(32px,5vw,56px)] font-black leading-[1.1] tracking-tight">Engineered for Indian conditions</h2>
            <p className="mt-4 text-zinc-400 text-[17px]">From precision components to heavy structures — all manufactured in our ISO-certified plants.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link key={product.id} to={`/products/${product.id}`} className="group relative">
                <div className="relative overflow-hidden rounded-[1.75rem] bg-[#0B0F14] border border-white/10 hover:border-white/20 transition-all duration-500">
                  <div className="relative h-[260px] overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/40 to-transparent" />
                    <div className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-medium text-amber-300 uppercase tracking-wide">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition">{product.name}</h3>
                    <p className="mt-2 text-sm text-zinc-400 line-clamp-2">{product.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {Object.entries(product.specs).slice(0,2).map(([k, v]) => (
                        <span key={k} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-[11px] text-zinc-300">
                          {v as string}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative py-24 border-y border-white/5 bg-white/[0.01]">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-[clamp(28px,4vw,44px)] font-black tracking-tight">Our production process</h2>
            <p className="mt-3 text-zinc-400">5-stage quality gate system ensuring zero defects</p>
          </div>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: "01", title: "Raw Material", desc: "IS-certified steel, traceability", icon: Package },
              { step: "02", title: "Manufacturing", desc: "CNC, fabrication, welding", icon: Cog },
              { step: "03", title: "In-Process QC", desc: "100% inspection at each stage", icon: Gauge },
              { step: "04", title: "Final Testing", desc: "CMM, NDT, load testing", icon: FlaskConical },
              { step: "05", title: "Dispatch", desc: "Export packing, JIT delivery", icon: Truck },
            ].map((item, i) => (
              <div key={item.step} className="relative">
                {i < 4 && <div className="hidden md:block absolute top-[52px] left-[calc(50%+40px)] right-[-40px] h-px bg-gradient-to-r from-amber-500/50 to-transparent" />}
                <div className="relative bg-[#0B0F14] border border-white/10 rounded-2xl p-6 text-center hover:border-amber-500/30 transition">
                  <div className="size-12 mx-auto rounded-xl bg-amber-500/10 border border-amber-500/20 grid place-items-center mb-4">
                    <item.icon className="size-5 text-amber-400" />
                  </div>
                  <div className="text-[11px] font-mono text-amber-400/70">{item.step}</div>
                  <div className="font-bold text-white mt-1">{item.title}</div>
                  <div className="text-xs text-zinc-500 mt-1.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <div className="inline-flex items-center gap-2 mb-6">
                  <div className="h-px w-12 bg-amber-500/50" />
                  <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">Why Bharat</span>
                </div>
                <h2 className="text-[clamp(32px,5vw,52px)] font-black leading-[1.1] tracking-tight">Indian manufacturing, global standards</h2>
                <p className="mt-5 text-[17px] leading-relaxed text-zinc-300">We combine the cost advantage of Indian manufacturing with German-level precision and Japanese-level quality systems.</p>
                <div className="mt-8">
                  <img src="/images/warehouse.jpg" alt="Infrastructure" className="w-full h-[280px] object-cover rounded-3xl border border-white/10" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { icon: Wrench, title: "Advanced Machinery", desc: "42 CNC machines including 5-axis, turn-mill centers, and robotic welding cells from DMG Mori and Fanuc." },
                  { icon: Users, title: "Skilled Engineers", desc: "1,200+ workforce with average 12 years experience. 45 engineers in design and process." },
                  { icon: Timer, title: "Fast Production", desc: "Typical lead time 3-4 weeks for prototypes, 6-8 weeks for production. Emergency 72-hour service available." },
                  { icon: Shield, title: "Quality Assurance", desc: "NABL lab, Zeiss CMM, <50 PPM rejection rate, full PPAP and traceability." },
                  { icon: Truck, title: "Timely Delivery", desc: "98.7% on-time delivery across India. Dedicated fleet for JIT supply to Pune-Chakan, Chennai, Gurgaon belts." },
                  { icon: Globe2, title: "Nationwide Supply", desc: "3 plants serving all industrial corridors. Export to 12 countries including Germany, UAE, and USA." },
                ].map((item) => (
                  <div key={item.title} className="group relative">
                    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition blur" />
                    <div className="relative h-full bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/[0.04] hover:border-white/20 transition">
                      <div className="size-10 rounded-xl bg-amber-500/10 border border-amber-500/20 grid place-items-center mb-4">
                        <item.icon className="size-5 text-amber-400" />
                      </div>
                      <h3 className="font-bold text-white text-[17px]">{item.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="relative py-16 border-y border-white/5">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 grid place-items-center">
                <Award className="size-6 text-amber-400" />
              </div>
              <div>
                <div className="font-bold text-white">Certified & Compliant</div>
                <div className="text-sm text-zinc-400">Meeting global manufacturing standards</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {certifications.map(cert => (
                <div key={cert.name} className="group px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amber-500/30 transition">
                  <div className="flex items-center gap-2.5">
                    <cert.icon className="size-4 text-amber-400" />
                    <div>
                      <div className="text-xs font-semibold text-white leading-none">{cert.name}</div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">{cert.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-8 mb-12">
            <div>
              <h2 className="text-[clamp(28px,4vw,44px)] font-black tracking-tight">Recent projects</h2>
              <p className="mt-2 text-zinc-400">Delivering critical components for India's infrastructure</p>
            </div>
            <Link to="/projects" className="text-sm font-medium text-amber-400 hover:gap-2 flex items-center gap-1.5 transition-all">View all <ArrowRight className="size-4" /></Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {projects.map(project => (
              <Link key={project.id} to={`/projects`} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F14] hover:border-white/20 transition">
                <div className="relative h-[220px]">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur text-[11px] font-medium text-white border border-white/10">
                    {project.year}
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-[11px] uppercase tracking-wide text-amber-400 font-medium">{project.location}</div>
                  <div className="font-bold text-white mt-1 group-hover:text-amber-400 transition">{project.title}</div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-zinc-500">Project Value</span>
                    <span className="text-sm font-semibold text-white">{project.value}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 border-y border-white/5 bg-white/[0.01]">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-6">
              <Quote className="size-4 text-amber-400" />
              <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">Client Voices</span>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.name} className="relative bg-[#0B0F14] border border-white/10 rounded-2xl p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-[15px] leading-relaxed text-zinc-300">"{t.text}"</p>
                  <div className="mt-5 pt-5 border-t border-white/5">
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-xs text-zinc-500">{t.company}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-[clamp(28px,4vw,44px)] font-black tracking-tight">Leadership team</h2>
              <p className="mt-2 text-zinc-400">Engineers leading India's manufacturing transformation</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(member => (
              <div key={member.name} className="group text-center">
                <div className="relative mx-auto w-[180px] h-[180px] mb-4">
                  <div className="absolute -inset-3 bg-amber-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition" />
                  <img src={member.image} alt={member.name} className="relative w-full h-full object-cover rounded-full border-2 border-white/10 group-hover:border-amber-500/50 transition" />
                </div>
                <div className="font-bold text-white">{member.name}</div>
                <div className="text-sm text-amber-400">{member.role}</div>
                <div className="text-xs text-zinc-500 mt-1">{member.exp} experience</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-orange-600/10 to-transparent p-[1px]">
            <div className="relative rounded-[2rem] bg-[#050709]/90 backdrop-blur-2xl px-8 sm:px-14 py-14 text-center">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(245,158,11,0.15),transparent_60%)]" />
              <div className="relative">
                <h3 className="text-[clamp(28px,4vw,44px)] font-black tracking-tight leading-tight">
                  Ready to manufacture<br/>in India?
                </h3>
                <p className="mt-4 text-zinc-300 max-w-xl mx-auto">Visit our Pune plant, meet our engineers, and see how we can reduce your costs by 30-40% while maintaining global quality.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link to="/contact" className="px-7 py-3.5 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400 transition shadow-lg shadow-amber-500/20">
                    Schedule Plant Visit
                  </Link>
                  <a href={`tel:${company.phone}`} className="px-7 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition">
                    Call +91 {company.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function AboutPage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-[clamp(36px,6vw,64px)] font-black tracking-tight leading-[1.1]">About Bharat Industries</h1>
          <p className="mt-6 text-[18px] leading-relaxed text-zinc-300">From a small workshop in Bhosari to three integrated manufacturing plants across India — our journey mirrors India's manufacturing renaissance.</p>
        </div>

        <div className="mt-16 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            <div className="prose prose-invert max-w-none">
              <div className="not-prose grid sm:grid-cols-3 gap-4 mb-12">
                {[
                  { label: "Founded", value: "1998" },
                  { label: "Revenue FY24", value: "₹340 Cr" },
                  { label: "Workforce", value: "1,200+" },
                ].map(i => (
                  <div key={i.label} className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                    <div className="text-2xl font-black text-amber-400">{i.value}</div>
                    <div className="text-xs uppercase tracking-wide text-zinc-500 mt-1">{i.label}</div>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-white !mb-4">Our Story</h2>
              <p className="text-zinc-300 leading-relaxed">
                Rajesh Patil started Bharat Industries in 1998 with a second-hand lathe machine in a rented 5,000 sq ft shed in Pune's Bhosari MIDC. The first order was 500 tractor components for Mahindra at ₹47 per piece.
              </p>
              <p className="text-zinc-300 leading-relaxed">
                Today, we operate 3 plants totaling 4.2 lakh sq ft across Pune (Chakan), Ahmedabad (Vatva GIDC), and Chennai (Oragadam SIPCOT). Our Pune plant is our headquarters and precision machining center, Ahmedabad handles heavy fabrication, and Chennai serves automotive OEMs in the south.
              </p>

              <h2 className="text-2xl font-bold text-white !mt-12 !mb-4">Infrastructure</h2>
              <div className="not-prose grid sm:grid-cols-2 gap-4">
                {[
                  { plant: "Pune Plant", area: "1.8 Lakh sq ft", focus: "CNC Machining, Assembly", machines: "28 CNC" },
                  { plant: "Ahmedabad Plant", area: "1.5 Lakh sq ft", focus: "Steel Fabrication", machines: "5000 MT/month" },
                  { plant: "Chennai Plant", area: "0.9 Lakh sq ft", focus: "Automotive Components", machines: "14 CNC" },
                ].map(p => (
                  <div key={p.plant} className="bg-[#0B0F14] border border-white/10 rounded-xl p-5">
                    <div className="font-bold text-amber-400">{p.plant}</div>
                    <div className="mt-2 space-y-1 text-sm text-zinc-400">
                      <div>Area: {p.area}</div>
                      <div>Focus: {p.focus}</div>
                      <div>Capacity: {p.machines}</div>
                    </div>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-white !mt-12 !mb-4">Vision 2030</h2>
              <p className="text-zinc-300 leading-relaxed">
                To become India's top 10 precision manufacturing company with ₹1,000 crore revenue, serving global OEMs from Indian plants. We're investing ₹85 crore in Industry 4.0 automation and a new plant in Hosur by 2026.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="bg-[#0B0F14] border border-white/10 rounded-2xl p-6">
                <h3 className="font-bold text-white mb-4">Quick Facts</h3>
                <ul className="space-y-3 text-sm text-zinc-300">
                  <li className="flex justify-between"><span>ISO Certified</span><span className="text-amber-400">Since 2004</span></li>
                  <li className="flex justify-between"><span>Export %</span><span className="text-amber-400">23%</span></li>
                  <li className="flex justify-between"><span>On-time Delivery</span><span className="text-amber-400">98.7%</span></li>
                  <li className="flex justify-between"><span>Rejection Rate</span><span className="text-amber-400">&lt;50 PPM</span></li>
                </ul>
              </div>
              <img src="/images/infrastructure.jpg" alt="Plant" className="w-full h-[240px] object-cover rounded-2xl border border-white/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ServicesPage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <h1 className="text-[clamp(36px,6vw,64px)] font-black tracking-tight">Manufacturing Services</h1>
        <p className="mt-4 text-zinc-400 max-w-2xl">Complete manufacturing solutions from design to dispatch, all under one roof in India.</p>
        
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {services.map(s => (
            <Link key={s.id} to={`/services/${s.id}`} className="group bg-[#0B0F14] border border-white/10 rounded-2xl overflow-hidden hover:border-amber-500/30 transition">
              <div className="grid sm:grid-cols-5 gap-0">
                <div className="sm:col-span-2 h-[200px] sm:h-full">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="sm:col-span-3 p-6">
                  <div className="flex items-start gap-3">
                    <div className="size-10 rounded-xl bg-amber-500/10 border border-amber-500/20 grid place-items-center shrink-0">
                      <s.icon className="size-5 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold group-hover:text-amber-400 transition">{s.title}</h3>
                      <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {s.features.map(f => <span key={f} className="text-[11px] px-2 py-1 rounded bg-white/5 text-zinc-400">{f}</span>)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function ServiceDetail() {
  const { id } = useParams()
  const service = services.find(s => s.id === id) || services[0]
  const navigate = useNavigate()

  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="mb-8 text-sm text-zinc-400 hover:text-white flex items-center gap-1.5"><ChevronRight className="size-4 rotate-180" /> Back to Services</button>
        
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="size-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 grid place-items-center">
                <service.icon className="size-7 text-amber-400" />
              </div>
              <div>
                <h1 className="text-[clamp(32px,5vw,48px)] font-black tracking-tight leading-tight">{service.title}</h1>
                <p className="mt-3 text-[17px] text-zinc-300">{service.desc}</p>
              </div>
            </div>

            <img src={service.image} alt={service.title} className="w-full h-[380px] object-cover rounded-2xl border border-white/10 mb-10" />

            <div className="prose prose-invert max-w-none">
              <h2 className="text-xl font-bold">Capabilities</h2>
              <p className="text-zinc-300">Our {service.title.toLowerCase()} facility in Pune and Ahmedabad is equipped with latest machinery and operated by skilled Indian technicians with average 10+ years experience.</p>
              <ul className="text-zinc-300">
                {service.features.map(f => <li key={f}>{f} — delivered with full documentation and traceability</li>)}
                <li>Capacity to handle projects from prototype (1 piece) to mass production (100,000+ per month)</li>
                <li>Dedicated project managers for each client with weekly updates</li>
              </ul>

              <h2 className="text-xl font-bold mt-10">Industries Served</h2>
              <p className="text-zinc-300">Automotive (Tata, Mahindra, Ashok Leyland), Construction Equipment (JCB, L&T), Energy (BHEL, Siemens), and Infrastructure.</p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-[#0B0F14] border border-white/10 rounded-2xl p-6">
              <h3 className="font-bold text-white mb-4">Request Quote</h3>
              <div className="space-y-3">
                <input placeholder="Your Name" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 outline-none focus:border-amber-500/50" />
                <input placeholder="Company" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 outline-none focus:border-amber-500/50" />
                <input placeholder="Phone" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 outline-none focus:border-amber-500/50" />
                <textarea placeholder="Project details" rows={3} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 outline-none focus:border-amber-500/50" />
                <button className="w-full py-2.5 rounded-xl bg-amber-500 text-black font-semibold hover:bg-amber-400 transition">Get Quote in 24 Hours</button>
              </div>
              <div className="mt-6 pt-6 border-t border-white/10 text-sm text-zinc-400">
                <div className="flex items-center gap-2 mb-2"><Phone className="size-4 text-amber-400" /> +91 {company.phone}</div>
                <div className="flex items-center gap-2"><Mail className="size-4 text-amber-400" /> {company.email}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProductsPage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <h1 className="text-[clamp(36px,6vw,64px)] font-black tracking-tight">Products</h1>
        <p className="mt-4 text-zinc-400 max-w-2xl">Standard and custom-engineered products manufactured in India for Indian and global markets.</p>
        
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => (
            <Link key={p.id} to={`/products/${p.id}`} className="group bg-[#0B0F14] border border-white/10 rounded-2xl overflow-hidden hover:border-amber-500/30 transition hover:-translate-y-1">
              <div className="h-[240px] overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-6">
                <div className="text-[11px] uppercase tracking-wide text-amber-400 font-medium">{p.category}</div>
                <h3 className="text-xl font-bold mt-1 group-hover:text-amber-400 transition">{p.name}</h3>
                <p className="mt-2 text-sm text-zinc-400">{p.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === id) || products[0]
  
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <img src={product.image} alt={product.name} className="w-full h-[420px] object-cover rounded-2xl border border-white/10" />
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[1,2,3].map(i => (
                <img key={i} src={product.image} alt="" className="w-full h-[100px] object-cover rounded-xl border border-white/10 opacity-70 hover:opacity-100 cursor-pointer transition" />
              ))}
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wide text-amber-400 font-medium">{product.category}</div>
            <h1 className="text-[clamp(28px,4vw,40px)] font-black mt-2 leading-tight">{product.name}</h1>
            <p className="mt-4 text-zinc-300 leading-relaxed">{product.desc} Manufactured in our ISO-certified facilities with complete material test certificates and dimensional reports.</p>
            
            <div className="mt-8 bg-[#0B0F14] border border-white/10 rounded-2xl p-6">
              <h3 className="font-bold mb-4">Specifications</h3>
              <div className="space-y-2.5 text-sm">
                {Object.entries(product.specs).map(([k,v]) => (
                  <div key={k} className="flex justify-between py-2 border-b border-white/5 last:border-0">
                    <span className="text-zinc-500 capitalize">{k}</span>
                    <span className="text-white font-medium">{v as string}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Link to="/contact" className="flex-1 py-3 rounded-xl bg-amber-500 text-black font-bold text-center hover:bg-amber-400 transition">Enquire Now</Link>
              <button className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition">Download Specs</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfrastructurePage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <h1 className="text-[clamp(36px,6vw,64px)] font-black tracking-tight">Infrastructure</h1>
        <p className="mt-4 text-zinc-400 max-w-2xl">4.2 lakh sq ft of manufacturing space across 3 plants in India's industrial corridors.</p>
        
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { title: "Pune Plant - Chakan MIDC", img: "/images/hero-factory.jpg", desc: "1.8 lakh sq ft, 28 CNC machines" },
            { title: "Ahmedabad - Vatva GIDC", img: "/images/steel-plant.jpg", desc: "1.5 lakh sq ft, fabrication" },
            { title: "Chennai - Oragadam", img: "/images/factory-workers.jpg", desc: "0.9 lakh sq ft, automotive" },
            { title: "CNC Shop", img: "/images/cnc-machining.jpg", desc: "42 machines, 5-axis capability" },
            { title: "Quality Lab", img: "/images/quality-inspection.jpg", desc: "NABL accredited, Zeiss CMM" },
            { title: "Warehouse", img: "/images/warehouse.jpg", desc: "50,000 sq ft, 5000 pallet positions" },
          ].map(item => (
            <div key={item.title} className="group relative overflow-hidden rounded-2xl border border-white/10">
              <img src={item.img} alt={item.title} className="w-full h-[260px] object-cover group-hover:scale-105 transition duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="font-bold text-white">{item.title}</div>
                <div className="text-sm text-zinc-300">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectsPage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <h1 className="text-[clamp(36px,6vw,64px)] font-black tracking-tight">Projects</h1>
        <div className="mt-12 space-y-6">
          {projects.map(p => (
            <div key={p.id} className="group bg-[#0B0F14] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition">
              <div className="grid md:grid-cols-5 gap-0">
                <div className="md:col-span-2 h-[220px] md:h-full">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                </div>
                <div className="md:col-span-3 p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-amber-400 font-medium">{p.location} • {p.year}</div>
                      <h3 className="text-2xl font-bold mt-1">{p.title}</h3>
                      <p className="mt-3 text-zinc-400">Successfully delivered precision components and structures with zero defects and 3 weeks ahead of schedule.</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs text-zinc-500">Value</div>
                      <div className="text-xl font-bold text-amber-400">{p.value}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CertificationsPage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <h1 className="text-[clamp(36px,6vw,64px)] font-black tracking-tight">Certifications</h1>
        <p className="mt-4 text-zinc-400">Our commitment to quality, safety, and environment is validated by leading global bodies.</p>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map(c => (
            <div key={c.name} className="bg-[#0B0F14] border border-white/10 rounded-2xl p-8 text-center hover:border-amber-500/30 transition">
              <div className="size-14 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 grid place-items-center mb-4">
                <c.icon className="size-7 text-amber-400" />
              </div>
              <div className="text-xl font-bold">{c.name}</div>
              <div className="text-sm text-zinc-400 mt-1">{c.desc}</div>
              <div className="mt-4 text-xs text-zinc-500">Valid till 2026 • Annual audit passed</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CareersPage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <h1 className="text-[clamp(36px,6vw,64px)] font-black tracking-tight">Careers</h1>
        <p className="mt-4 text-zinc-400 max-w-2xl">Join 1,200+ engineers and technicians building India's manufacturing future.</p>
        <div className="mt-12 space-y-4">
          {[
            { role: "CNC Programmer - VMC", location: "Pune", exp: "3-5 years" },
            { role: "Quality Engineer", location: "Chennai", exp: "2-4 years" },
            { role: "Welding Supervisor", location: "Ahmedabad", exp: "5-8 years" },
            { role: "Design Engineer - SolidWorks", location: "Pune", exp: "1-3 years" },
          ].map(job => (
            <div key={job.role} className="bg-[#0B0F14] border border-white/10 rounded-2xl p-6 flex items-center justify-between hover:border-white/20 transition">
              <div>
                <div className="font-bold text-white text-lg">{job.role}</div>
                <div className="text-sm text-zinc-400 mt-1">{job.location} • {job.exp} experience</div>
              </div>
              <button className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-amber-500 hover:text-black hover:border-amber-500 transition font-medium">Apply</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function BlogPage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <h1 className="text-[clamp(36px,6vw,64px)] font-black tracking-tight">Insights</h1>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {blogs.map(b => (
            <article key={b.id} className="bg-[#0B0F14] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition">
              <img src={b.image} alt={b.title} className="w-full h-[200px] object-cover" />
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-zinc-500"><span className="px-2 py-1 rounded bg-amber-500/10 text-amber-400">{b.category}</span><span>{b.date}</span></div>
                <h3 className="mt-3 font-bold text-lg leading-snug">{b.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

function FAQPage() {
  const faqs = [
    { q: "What is your minimum order quantity?", a: "We accept orders from 1 piece for prototypes to 100,000+ for production. No MOQ for established clients." },
    { q: "Do you provide design support?", a: "Yes, our 45-member engineering team in Pune provides DFM, CAD, and prototyping support." },
    { q: "What are your lead times?", a: "Prototypes: 2-3 weeks. Production: 6-8 weeks. Emergency orders: 72 hours (subject to capacity)." },
    { q: "Do you export?", a: "Yes, we export to 12 countries including Germany, UAE, USA, and Southeast Asia. Full export documentation provided." },
    { q: "Can we visit your plant?", a: "Absolutely. We host 20+ client visits monthly. Schedule via phone or email." },
  ]
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <h1 className="text-[clamp(36px,6vw,64px)] font-black tracking-tight">FAQs</h1>
        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="bg-[#0B0F14] border border-white/10 rounded-2xl p-6">
              <div className="font-bold text-white">{f.q}</div>
              <div className="mt-2 text-zinc-400">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ContactPage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-[clamp(36px,6vw,64px)] font-black tracking-tight leading-[1.1]">Let's build together</h1>
          <p className="mt-4 text-[18px] text-zinc-300">Visit our plants in Pune, Ahmedabad, or Chennai. Or send us your drawing for a quote in 24 hours.</p>
        </div>

        <div className="mt-16 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="bg-[#0B0F14] border border-white/10 rounded-2xl p-8">
              <h2 className="text-xl font-bold mb-6">Send Inquiry</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <input placeholder="Full Name *" className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-amber-500/50" />
                <input placeholder="Company *" className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-amber-500/50" />
                <input placeholder="Phone *" className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-amber-500/50" />
                <input placeholder="Email *" className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-amber-500/50" />
                <select className="sm:col-span-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-amber-500/50 text-zinc-400">
                  <option>Select Service</option>
                  {services.map(s => <option key={s.id}>{s.title}</option>)}
                </select>
                <textarea placeholder="Project Details, Quantity, Material, Timeline..." rows={5} className="sm:col-span-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-amber-500/50" />
              </div>
              <button className="mt-6 w-full sm:w-auto px-8 py-3 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400 transition flex items-center justify-center gap-2">
                <Send className="size-4" /> Send Inquiry
              </button>
              <p className="mt-3 text-xs text-zinc-500">We respond within 4 working hours. Your data is secure.</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            {company.addresses.map((addr, i) => (
              <div key={i} className="bg-[#0B0F14] border border-white/10 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-xl bg-amber-500/10 border border-amber-500/20 grid place-items-center shrink-0">
                    <MapPin className="size-5 text-amber-400" />
                  </div>
                  <div>
                    <div className="font-bold text-white">Plant {i+1}</div>
                    <div className="text-sm text-zinc-400 mt-1 leading-relaxed">{addr}</div>
                    <div className="mt-3 text-xs text-zinc-500">Mon-Sat: 8:00 AM - 8:00 PM IST</div>
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-[#0B0F14] border border-white/10 rounded-2xl p-6">
              <div className="space-y-3">
                <a href={`tel:${company.phone}`} className="flex items-center gap-3 text-zinc-300 hover:text-white transition">
                  <Phone className="size-5 text-amber-400" />
                  <span className="font-medium">+91 {company.phone}</span>
                </a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 text-zinc-300 hover:text-white transition">
                  <Mail className="size-5 text-amber-400" />
                  <span>{company.email}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 h-[220px] bg-[#0B0F14] grid place-items-center">
              <div className="text-center">
                <MapPin className="size-8 text-zinc-600 mx-auto mb-2" />
                <div className="text-sm text-zinc-500">Google Maps integration</div>
                <div className="text-xs text-zinc-600 mt-1">Pune • Ahmedabad • Chennai</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// App
export default function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
    const style = document.createElement('style')
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Fragment+Mono&display=swap');
      * { font-variant-ligatures: common-ligatures; }
      html, body { background: #030712; }
      body { font-family: 'Instrument Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
      ::-webkit-scrollbar { width: 10px; height: 10px; }
      ::-webkit-scrollbar-thumb { background: #27272a; border-radius: 999px; border: 2px solid #030712; }
      ::-webkit-scrollbar-thumb:hover { background: #3f3f46; }
    `
    document.head.appendChild(style)
  }, [])

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#030712] text-white antialiased selection:bg-amber-500/30 selection:text-amber-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/infrastructure" element={<InfrastructurePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}