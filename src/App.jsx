import { useState, useRef } from 'react'
import { projects } from './projectData.js'
import { motion, useReducedMotion } from 'motion/react'
import { Menu, X, ArrowRight, Mail, RadioTower, GraduationCap, FolderOpen, Award, Briefcase, Users, SatelliteDish, Antenna, Network, Cable, Cpu, Video, CalendarDays, ZoomIn, ShieldCheck, ChevronLeft, ChevronRight, Download } from 'lucide-react'

const navLinks = [
  ['Beranda', 'home'], ['Tentang Saya', 'about'], ['Pendidikan', 'education'],
  ['Keahlian', 'skills'], ['Hobi', 'hobi'], ['Pengalaman', 'experience'], ['Organisasi', 'organization'],
  ['Proyek', 'projects'], ['Sertifikat', 'certificates'], ['Kontak', 'contact'],
]
const stats = [
  { value: '13', label: 'Proyek Akademik', icon: FolderOpen },
  { value: '5', label: 'Sertifikat', icon: Award },
  { value: '1', label: 'Pengalaman Magang', icon: Briefcase },
  { value: '2', label: 'Jabatan Organisasi', icon: Users },
]
const education = [
  ['2023 – Sekarang', 'Politeknik Negeri Semarang', 'D4 Teknik Telekomunikasi', 'Jurusan Teknik Elektro'],
  ['2020 – 2023', 'SMA Negeri 9 Semarang', 'Sekolah Menengah Atas', 'Semarang, Jawa Tengah'],
]
const technicalSkills = [
  { title: 'Komunikasi Satelit', icon: SatelliteDish, skills: ['VSAT', 'Network Monitoring', 'Troubleshooting', 'Sistem Komunikasi Satelit'] },
  { title: 'RF dan Jaringan Seluler', icon: Antenna, skills: ['Atoll', 'TEMS', 'CST Studio Suite', '4G LTE', 'GSM', 'Perancangan Antena'] },
  { title: 'Jaringan Komputer', icon: Network, skills: ['Cisco Packet Tracer', 'VLAN', 'Routing', 'Switching', 'Subnetting', 'TCP/IP'] },
  { title: 'Komunikasi Serat Optik', icon: Cable, skills: ['Fusion Splicing', 'Fast Connector', 'Fiber Cleaving', 'Optical Light Source', 'Optical Power Meter', 'Pengukuran Redaman'] },
  { title: 'Pemrograman dan IoT', icon: Cpu, skills: ['Python', 'TCP Socket', 'ESP32', 'Integrasi Sensor', 'Internet of Things'] },
  { title: 'Teknik Broadcasting', icon: Video, skills: ['Camera Operation', 'Video Production', 'Talent', 'Tim Produksi'] },
]
const softSkills = ['Kepemimpinan', 'Kerja Sama Tim', 'Kedisiplinan', 'Komunikasi', 'Pemecahan Masalah', 'Tanggung Jawab', 'Manajemen Waktu', 'Adaptasi']
const internshipPhotos = ['Ruangan monitoring NOC', 'Dokumentasi Hari Kartini', 'Buka bersama karyawan PT BKU', 'Pelatihan pengaturan IP SCC', 'Pengecekan perangkat', 'Pelatihan penyambungan kabel'].map((caption, i) => ({ caption, src: `/dokumentasi/magang/${i + 1}.webp` }))
const organizationPhotos = ['Dokumentasi kegiatan formal organisasi', 'Pendampingan dalam kegiatan kampus', 'Foto bersama rekan organisasi', 'Dokumentasi kelompok Resimen Mahasiswa', 'Peringatan Hari Pendidikan Nasional, 2 Mei 2024', 'Foto bersama peserta kegiatan Resimen Mahasiswa'].map((caption, i) => ({ caption, src: `/dokumentasi/organisasi/${i + 1}.webp` }))
const cardClass = 'rounded-2xl border border-white/10 bg-[#11263C]/40 p-6 transition hover:border-cyan-400/40'

function Section({ id, label, title, accent, children }) {
  return <section id={id} className="mx-auto max-w-7xl px-6 py-20 md:py-24">
    <p className="text-sm font-extrabold tracking-[0.3em] text-cyan-400" style={{ fontWeight: 800 }}>{label}</p>
    <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{title} {accent}</h2>
    {children}
  </section>
}

function Tags({ items }) {
  return <div className="flex flex-wrap gap-2">{items.map(item => <span key={item} className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-sm text-slate-300">{item}</span>)}</div>
}

function Gallery({ photos, title, columns = "grid-cols-2 lg:grid-cols-3" }) {
  const dialog = useRef(null)
  const [active, setActive] = useState(0)
  const photo = photos[active]
  const move = (step) => setActive(i => (i + step + photos.length) % photos.length)
  return <>
    {title && <h3 className="mt-10 mb-5 text-2xl font-bold">{title}</h3>}
    <div className={`grid gap-4 ${columns}`}>
      {photos.map((item, i) => <button key={item.src} type="button" onClick={() => { setActive(i); dialog.current.showModal() }} className="group overflow-hidden rounded-xl border border-white/10 bg-[#11263C]/40 text-left transition hover:border-cyan-400/50 focus-visible:outline-2 focus-visible:outline-cyan-400">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
          <img src={item.src} alt={item.caption} loading="lazy" className={`h-full w-full transition duration-300 group-hover:scale-105 ${item.src === '/dokumentasi/organisasi/3.webp' ? 'object-cover object-top' : 'object-contain'}`} />
          <span className="absolute bottom-3 right-3 rounded-lg bg-slate-950/80 p-2 text-cyan-400"><ZoomIn size={20} /></span>
        </div>
        <p className="p-4 text-sm text-slate-300">{item.caption}</p>
      </button>)}
    </div>
    <dialog ref={dialog} aria-label={title || "Pratinjau foto hobi"} onClick={e => { if (e.target === dialog.current) dialog.current.close() }} onKeyDown={e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1) }} className="fixed inset-0 m-auto max-h-[94vh] w-[94vw] max-w-5xl overflow-auto rounded-2xl border border-cyan-400/30 bg-[#080F1E] p-4 text-white backdrop:bg-black/85">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-300">{active + 1} / {photos.length}</p>
        <button type="button" onClick={() => dialog.current.close()} aria-label="Tutup foto" className="rounded-lg p-2 text-cyan-400 hover:bg-white/10"><X /></button>
      </div>
      <img src={photo.src} alt={photo.caption} className="mx-auto max-h-[70vh] w-full object-contain" />
      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" onClick={() => move(-1)} aria-label="Foto sebelumnya" className="rounded-lg border border-white/10 p-3 text-cyan-400"><ChevronLeft /></button>
        <p className="text-center text-sm text-slate-300">{photo.caption}</p>
        <button type="button" onClick={() => move(1)} aria-label="Foto berikutnya" className="rounded-lg border border-white/10 p-3 text-cyan-400"><ChevronRight /></button>
      </div>
    </dialog>
  </>
}

function AcademicProjects({ reduceMotion }) {
  const [category, setCategory] = useState('Semua')
  const [expanded, setExpanded] = useState(null)
  const [playing, setPlaying] = useState(null)
  const categories = ['Semua', ...new Set(projects.map(p => p.category))]
  const visible = category === 'Semua' ? projects : projects.filter(p => p.category === category)
  const categoryIcons = {'Komunikasi Seluler': RadioTower, 'Antena dan Propagasi': Antenna, 'Embedded System dan IoT': Cpu, 'Jaringan Komputer Lanjut': Network, 'Pemrograman Telekomunikasi': Network, 'Komunikasi Serat Optik': Cable, 'Teknik Broadcasting': Video}
  return <>
    <p className="mt-5 max-w-3xl leading-relaxed text-slate-400">Kumpulan karya akademik, praktikum, simulasi dan proyek kelompok selama menempuh pendidikan Teknik Telekomunikasi. Pilih bidang untuk melihat metode, hasil, kompetensi dan dokumentasi setiap proyek.</p>
    <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter kategori proyek">
      {categories.map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => {setCategory(c); setExpanded(null); setPlaying(null)}} className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${category === c ? 'border-cyan-400 bg-cyan-400 text-slate-950' : 'border-white/15 bg-[#11263C]/40 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-400'}`}>{c}</button>)}
    </div>
    <p className="mt-5 text-sm text-slate-400" aria-live="polite">Menampilkan {visible.length} dari {projects.length} proyek</p>
    <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {visible.map(p => {const Icon = categoryIcons[p.category] || FolderOpen; const open = expanded === p.id; return <motion.article key={p.id} layout={false} initial={reduceMotion ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}} className={`overflow-hidden rounded-2xl border border-white/10 bg-[#11263C]/40 transition hover:border-cyan-400/40 ${open ? 'md:col-span-2 lg:col-span-3' : ''}`}>
        <div className={`grid ${open ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]' : ''}`}>
          <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#0B192B]">
            {p.photos.length ? <img src={p.photos[0].src} alt={p.photos[0].caption} loading="lazy" className="h-full w-full object-contain" /> : <div className="tech-grid flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"><Icon size={50} className="text-cyan-400" /><p className="text-sm text-slate-300">{p.category}</p>{p.video && <span className="text-xs text-cyan-300">Video YouTube</span>}</div>}
          </div>
          <div className="flex min-w-0 flex-col p-6"><p className="text-xs tracking-wide text-cyan-400">{p.category}</p><h3 className="mt-2 text-xl font-bold leading-snug">{p.title}</h3><p className="mt-2 text-xs text-slate-400">{p.kind}</p><p className="mt-4 leading-relaxed text-slate-300">{p.description}</p><div className="mt-4"><Tags items={p.skills.slice(0,3)} /></div><button type="button" aria-expanded={open} aria-controls={`detail-${p.id}`} onClick={() => {setExpanded(open ? null : p.id);setPlaying(null)}} className="mt-6 flex w-fit items-center gap-2 rounded-lg border border-cyan-400/40 px-4 py-2 text-sm font-medium text-cyan-300 hover:bg-cyan-400/10">{open ? 'Tutup Detail' : 'Lihat Detail Proyek'} {open ? <X size={17}/> : <ArrowRight size={17}/>}</button></div>
        </div>
        {open && <div id={`detail-${p.id}`} className="border-t border-white/10 p-6 sm:p-8">
          {p.role && <div className="mb-6 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4"><p className="text-xs text-cyan-400">PERAN DAN KONTRIBUSI</p><p className="mt-2 font-medium">{p.role}</p></div>}
          <div className="grid gap-7 lg:grid-cols-2"><div><h4 className="text-lg font-semibold text-cyan-300">Metode dan ruang lingkup</h4><ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-slate-300">{p.method.map(m => <li key={m}>{m}</li>)}</ul></div><div><h4 className="text-lg font-semibold text-cyan-300">Hasil dan evaluasi</h4><p className="mt-4 leading-relaxed text-slate-300">{p.result}</p></div></div>
          {p.metrics && <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{p.metrics.map(([v,l])=><div key={l} className="rounded-xl border border-white/10 bg-[#080F1E] p-4"><p className="break-words text-xl font-bold text-cyan-400">{v}</p><p className="mt-1 text-sm text-slate-400">{l}</p></div>)}</div>}
          <h4 className="mt-8 mb-4 text-lg font-semibold">Kompetensi yang dikembangkan</h4><Tags items={p.skills}/>
          {p.photos.length > 0 && <Gallery key={p.id} photos={p.photos} title="Dokumentasi Proyek" />}
          {p.video && <div className="mt-8"><h4 className="mb-4 text-lg font-semibold">Hasil Produksi</h4>{playing === p.id ? <iframe className="aspect-video w-full max-w-3xl rounded-xl border border-white/10" src={`https://www.youtube-nocookie.com/embed/${p.video}?autoplay=1`} title={p.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /> : <button type="button" onClick={()=>setPlaying(p.id)} className="flex aspect-video w-full max-w-3xl flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-[#080F1E] text-cyan-300 hover:border-cyan-400"><Video size={42}/><span>Putar video YouTube</span><span className="text-xs text-slate-400">Memuat pemutar eksternal setelah diklik</span></button>}<a className="mt-4 inline-flex items-center gap-2 text-sm text-cyan-300 underline" href={`https://youtu.be/${p.video}`} target="_blank" rel="noopener noreferrer">Tonton langsung di YouTube <ArrowRight size={16}/></a></div>}
          {p.report && <div className="mt-8">
            <h4 className="mb-4 text-lg font-semibold">Dokumen Pendukung</h4>
            <div className="rounded-xl border border-white/10 bg-[#080F1E] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <FolderOpen size={28} className="mt-1 shrink-0 text-cyan-400" />
                <div className="min-w-0"><p className="break-words font-semibold text-white">{p.report.title}</p><p className="mt-1 text-sm text-slate-400">{p.report.type} · {p.report.pages} halaman</p></div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={p.report.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400">{p.report.type === 'Presentasi PDF' ? 'Lihat Presentasi' : 'Lihat Laporan'} <ArrowRight size={17}/></a>
                <a href={p.report.url} download className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 px-4 py-2.5 text-sm font-medium text-cyan-300 hover:bg-cyan-400/10 focus-visible:outline-2 focus-visible:outline-cyan-400"><Download size={17}/> Unduh PDF</a>
              </div>
            </div>
          </div>}
          <p className="mt-8 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">Sumber: {p.source}</p>
        </div>}
      </motion.article>})}
    </div>
  </>
}

const certificates = [
  { id: 'magang-bku', title: 'Sertifikat Praktik Kerja Lapangan', issuer: 'PT Bintang Komunikasi Utama', date: '14 Agustus 2026', category: 'Magang', description: 'Praktik kerja lapangan pada 18 Februari – 7 Agustus 2026 dengan predikat Amat Baik.' },
  { id: 'ccna-ensa', title: 'CCNA: Enterprise Networking, Security, and Automation', issuer: 'Cisco Networking Academy · Politeknik Negeri Semarang', date: '24 Februari 2026', category: 'Teknis', description: 'Sertifikat penyelesaian kursus Cisco Networking Academy.' },
  { id: 'ldk-polines', title: 'Panitia Latihan Dasar Kedisiplinan (LDK)', issuer: 'Politeknik Negeri Semarang', date: '26–28 Agustus 2025', category: 'Organisasi', description: 'Partisipasi sebagai panitia kegiatan Latihan Dasar Kedisiplinan Polines 2025.' },
  { id: 'ccna-srwe', title: 'CCNA: Switching, Routing, and Wireless Essentials', issuer: 'Cisco Networking Academy · Politeknik Negeri Semarang', date: '17 Juni 2025', category: 'Teknis', description: 'Sertifikat penyelesaian kursus Cisco Networking Academy.' },
  { id: 'diksar-menwa', title: 'Pendidikan Dasar (DIKSAR) Resimen Mahasiswa', issuer: 'Komando Resimen Induk · Kodam IV/Diponegoro', date: '7 Februari 2024', category: 'Pelatihan', description: 'Peserta DIKSAR Resimen Mahasiswa Mahadipa Jawa Tengah Yudha XLVII, 28 Januari – 7 Februari 2024.' },
].map(item => ({ ...item, src: `/dokumentasi/sertifikat/${item.id}.webp` }))

function CertificateGallery({ reduceMotion }) {
  const [category, setCategory] = useState('Semua')
  const [active, setActive] = useState(0)
  const dialog = useRef(null)
  const categories = ['Semua', 'Teknis', 'Magang', 'Organisasi', 'Pelatihan']
  const visible = category === 'Semua' ? certificates : certificates.filter(c => c.category === category)
  const current = visible[active] || visible[0]
  const move = step => setActive(i => (i + step + visible.length) % visible.length)
  return <>
    <p className="mt-5 max-w-3xl leading-relaxed text-slate-400">Dokumentasi penyelesaian kursus, pengalaman industri, pelatihan, dan kegiatan organisasi yang mendukung pengembangan kompetensi saya.</p>
    <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter sertifikat">
      {categories.map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => {setCategory(c);setActive(0)}} className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${category === c ? 'border-cyan-400 bg-cyan-400 text-slate-950' : 'border-white/15 bg-[#11263C]/40 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-400'}`}>{c}</button>)}
    </div>
    <p className="mt-5 text-sm text-slate-400" aria-live="polite">Menampilkan {visible.length} dari {certificates.length} sertifikat</p>
    <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {visible.map((item,i) => <motion.article key={item.id} initial={reduceMotion ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#11263C]/40 transition hover:border-cyan-400/40">
        <button type="button" aria-label={`Perbesar ${item.title}`} onClick={() => {setActive(i);dialog.current.showModal()}} className="group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#0B192B] p-3 focus-visible:outline-2 focus-visible:outline-cyan-400">
          <img src={item.src} alt={item.title} loading="lazy" className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]" />
          <span className="absolute bottom-3 right-3 rounded-lg bg-slate-950/85 p-2 text-cyan-400"><ZoomIn size={20}/></span>
        </button>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs tracking-wide text-cyan-400">{item.category}</p>
          <h3 className="mt-2 text-xl font-bold leading-snug">{item.title}</h3>
          <p className="mt-3 text-sm text-slate-300">{item.issuer}</p>
          <p className="mt-2 flex items-center gap-2 text-sm text-slate-400"><CalendarDays size={16}/>{item.date}</p>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-400">{item.description}</p>
          <button type="button" onClick={() => {setActive(i);dialog.current.showModal()}} className="mt-5 flex w-fit items-center gap-2 rounded-lg border border-cyan-400/40 px-4 py-2 text-sm font-medium text-cyan-300 hover:bg-cyan-400/10">Lihat Sertifikat <ZoomIn size={17}/></button>
        </div>
      </motion.article>)}
    </div>
    <p className="mt-6 text-xs leading-relaxed text-slate-400">Salinan sertifikat untuk portofolio publik. Nomor identitas tertentu disamarkan demi privasi.</p>
    <dialog ref={dialog} aria-label="Pratinjau sertifikat" onClick={e => {if(e.target === dialog.current) dialog.current.close()}} onKeyDown={e => {if(e.key === 'ArrowLeft') move(-1); if(e.key === 'ArrowRight') move(1)}} className="fixed inset-0 m-auto max-h-[94vh] w-[94vw] max-w-5xl overflow-auto rounded-2xl border border-cyan-400/30 bg-[#080F1E] p-4 text-white backdrop:bg-black/85">
      <div className="mb-3 flex items-center justify-between gap-3"><p className="text-sm text-slate-300">{active+1} / {visible.length}</p><button type="button" onClick={() => dialog.current.close()} aria-label="Tutup sertifikat" className="rounded-lg p-2 text-cyan-400 hover:bg-white/10"><X/></button></div>
      <img src={current.src} alt={current.title} className="mx-auto max-h-[72vh] w-full object-contain" />
      <div className="mt-4 flex items-center justify-between gap-3"><button type="button" disabled={visible.length < 2} onClick={() => move(-1)} aria-label="Sertifikat sebelumnya" className="rounded-lg border border-white/10 p-3 text-cyan-400 disabled:opacity-30"><ChevronLeft/></button><p className="text-center text-sm text-slate-300">{current.title}</p><button type="button" disabled={visible.length < 2} onClick={() => move(1)} aria-label="Sertifikat berikutnya" className="rounded-lg border border-white/10 p-3 text-cyan-400 disabled:opacity-30"><ChevronRight/></button></div>
    </dialog>
  </>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const reveal = { initial: reduceMotion ? false : { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }
  return <div className="min-h-screen bg-[#080F1E] text-white">
    {/* NAVBAR */}
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#080F1E]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
        <a href="#home" className="flex shrink-0 items-center gap-2"><RadioTower size={25} className="text-cyan-400" /><span className="text-xl font-bold tracking-widest">RASYAD<span className="text-cyan-400">.</span></span></a>
        <div className="hidden items-center gap-3 xl:flex 2xl:gap-5">{navLinks.map(([name, id]) => <a key={id} href={`#${id}`} className="text-sm text-slate-300 transition-colors hover:text-cyan-400">{name}</a>)}</div>
        <a href="#contact" className="hidden shrink-0 rounded-lg border border-cyan-400/50 px-5 py-2 text-sm text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950 xl:block">Hubungi Saya</a>
        <button type="button" className="text-cyan-400 xl:hidden" onClick={() => setMenuOpen(v => !v)} aria-label="Buka atau tutup navigasi" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </nav>
      {menuOpen && <div className="flex max-h-[75vh] flex-col gap-5 overflow-auto border-t border-white/10 bg-[#080F1E] p-6 xl:hidden">{navLinks.map(([name, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="text-slate-300 hover:text-cyan-400">{name}</a>)}</div>}
    </header>
    {/* BERANDA */}
    <section id="home" className="tech-grid relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div initial={reduceMotion ? false : { opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/5 px-4 py-2 text-xs text-cyan-400"><span className="h-2 w-2 rounded-full bg-cyan-400 motion-safe:animate-pulse" />Mahasiswa Teknik Telekomunikasi</div>
          <p className="mb-4 text-sm font-extrabold tracking-[0.3em] text-cyan-400" style={{ fontWeight: 800 }}>HALO, SAYA</p>
          <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: reduceMotion ? 0 : 0.12 }} className="text-4xl leading-tight font-bold text-white sm:text-5xl xl:text-6xl">Muhammad<br />Sabila Rasyad</motion.h1>
          <motion.h2 initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.4 }} className="mt-6 text-2xl font-extrabold text-cyan-400" style={{ fontWeight: 800 }}>Telecommunications Engineer</motion.h2>
          <p className="mt-5 max-w-xl leading-relaxed text-slate-400">Mahasiswa semester 7 Teknik Telekomunikasi dengan pengalaman di bidang komunikasi satelit, jaringan seluler, teknik RF, serat optik, jaringan komputer, serta Internet of Things (IoT).</p>
          <div className="mt-6 flex items-center gap-3 text-sm text-slate-400"><GraduationCap className="text-cyan-400" />Politeknik Negeri Semarang</div>
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.6 }} className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 motion-safe:hover:-translate-y-1 hover:shadow-[0_0_22px_rgba(34,211,238,0.3)]">Jelajahi Proyek <ArrowRight size={19} /></a>
            <a href="/CV-Muhammad-Sabila-Rasyad.pdf" download className="flex items-center gap-2 rounded-lg border border-cyan-400/50 px-6 py-3 font-medium text-cyan-400 transition hover:bg-cyan-400/10 motion-safe:hover:-translate-y-1 hover:shadow-[0_0_18px_rgba(34,211,238,0.18)]"><Download size={19} /> Unduh CV</a>
            <a href="#contact" className="flex items-center gap-2 rounded-lg border border-cyan-400/50 px-6 py-3 font-medium text-cyan-400 transition hover:bg-cyan-400/10 motion-safe:hover:-translate-y-1 hover:shadow-[0_0_18px_rgba(34,211,238,0.18)]"><Mail size={19} />Hubungi Saya</a>
          </motion.div>
        </motion.div>
        <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="relative flex justify-center">
          <div className="absolute top-1/2 left-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/25 bg-cyan-400/5" />
          <motion.div aria-hidden="true" initial={false} animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }} transition={{ duration: reduceMotion ? 0 : 4, ease: 'easeInOut' }} className="pointer-events-none absolute top-1/2 left-1/2 h-[95%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-400/25">
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_#22d3ee]" />
            <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-400/70" />
          </motion.div>
          <motion.img initial={false} animate={reduceMotion ? { y: 0 } : { y: [0, -9, 0, -9, 0] }} transition={{ duration: reduceMotion ? 0 : 4.4, ease: "easeInOut" }} src="/profile.png" alt="Muhammad Sabila Rasyad" className="relative z-10 h-auto max-h-[520px] w-full max-w-[400px] object-contain drop-shadow-[0_0_30px_rgba(34,211,238,0.15)]" />
        </motion.div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:col-span-2">{stats.map((stat, i) => <motion.div key={stat.label} initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay: reduceMotion ? 0 : i * 0.12 }} whileHover={reduceMotion ? undefined : { y: -5 }} className="rounded-xl border border-white/10 bg-[#11263C]/60 p-5 transition hover:border-cyan-400/40"><stat.icon size={24} className="mb-4 text-cyan-400" /><h3 className="text-3xl font-bold">{stat.value}</h3><p className="mt-1 text-sm text-slate-400">{stat.label}</p></motion.div>)}</div>
      </div>
    </section>
    {/* TENTANG SAYA */}
    <Section id="about" label="TENTANG SAYA" title="Mengenal Lebih Dekat" accent="Saya">
      <motion.div {...reveal} className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className={`${cardClass} p-8`}><h3 className="mb-5 text-2xl font-semibold">Profil Profesional</h3>
          <div className="space-y-4 leading-relaxed text-slate-400">
            <p>Saya Muhammad Sabila Rasyad, mahasiswa semester 7 Program Studi Sarjana Terapan Teknik Telekomunikasi, Jurusan Teknik Elektro, Politeknik Negeri Semarang.</p>
            <p>Saya memiliki pengalaman akademik dan praktik di bidang komunikasi satelit, perencanaan jaringan seluler, perancangan antena, komunikasi serat optik, jaringan komputer, serta Internet of Things (IoT).</p>
            <p>Melalui kegiatan magang di PT Bintang Komunikasi Utama, saya memperoleh pengalaman dalam monitoring sistem komunikasi satelit VSAT, analisis parameter jaringan, serta penanganan gangguan komunikasi satelit.</p>
            <p>Pengalaman berorganisasi di Resimen Mahasiswa membantu saya mengembangkan kemampuan kepemimpinan, kedisiplinan, tanggung jawab, komunikasi, dan kerja sama tim.</p>
            <p>Saya berkomitmen untuk terus mengembangkan kompetensi di bidang telekomunikasi dan infrastruktur jaringan serta menerapkan pengetahuan yang saya miliki dalam lingkungan industri profesional.</p>
          </div>
        </div>
        <div className={`${cardClass} p-8`}><h3 className="mb-6 text-2xl font-semibold">Informasi Pribadi</h3>{[['Nama Lengkap','Muhammad Sabila Rasyad'],['Domisili','Semarang, Jawa Tengah, Indonesia'],['Perguruan Tinggi','Politeknik Negeri Semarang'],['Jurusan','Teknik Elektro'],['Program Studi','D4 Teknik Telekomunikasi'],['Status','Mahasiswa Aktif Semester 7']].map(([label,value]) => <div key={label} className="border-b border-white/10 py-4"><p className="text-sm text-slate-400">{label}</p><p className="mt-1 font-medium">{value}</p></div>)}</div>
      </motion.div>
    </Section>
    {/* PENDIDIKAN */}
    <Section id="education" label="PENDIDIKAN" title="Riwayat" accent="Pendidikan">
      <div className="mt-10 grid gap-6 md:grid-cols-2">{education.map(([year, school, degree, description]) => <motion.div key={school} {...reveal} whileHover={reduceMotion ? undefined : { y: -5 }} className={`${cardClass} p-8`}><GraduationCap size={36} className="mb-5 text-cyan-400" /><p className="text-sm text-cyan-400">{year}</p><h3 className="mt-3 text-xl font-bold">{school}</h3><p className="mt-2 text-slate-300">{degree}</p><p className="mt-2 text-sm text-slate-400">{description}</p></motion.div>)}</div>
    </Section>
    {/* KEAHLIAN */}
    <Section id="skills" label="KOMPETENSI SAYA" title="Keahlian" accent="Teknis">
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-400">Pengetahuan dan keterampilan yang saya kembangkan melalui kegiatan perkuliahan, praktikum, proyek akademik, dan pengalaman magang.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{technicalSkills.map(category => <motion.div key={category.title} {...reveal} whileHover={reduceMotion ? undefined : { y: -5 }} className={cardClass}><div className="mb-5 inline-flex rounded-xl bg-cyan-400/10 p-3"><category.icon size={30} className="text-cyan-400" /></div><h3 className="mb-5 text-lg font-semibold text-cyan-400">{category.title}</h3><Tags items={category.skills} /></motion.div>)}</div>
      <h3 className="mt-12 mb-6 text-2xl font-extrabold text-white" style={{ fontWeight: 800 }}>Keahlian Nonteknis</h3><Tags items={softSkills} />
      {/* HOBI */}
      <div id="hobi" className="mt-12 scroll-mt-28">
        <h3 className="text-2xl font-extrabold text-white" style={{ fontWeight: 800 }}>Hobi</h3>
        <motion.div {...reveal} className="mt-7">
          <Gallery columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" photos={[
            { src: '/dokumentasi/hobi/naik-gunung.webp', caption: 'Naik Gunung' },
            { src: '/dokumentasi/hobi/sepak-bola.webp', caption: 'Sepak Bola' },
            { src: '/dokumentasi/hobi/jogging.webp', caption: 'Jogging' },
          ]} />
        </motion.div>
      </div>
    </Section>
    {/* PENGALAMAN MAGANG */}
    <Section id="experience" label="PENGALAMAN INDUSTRI" title="Pengalaman" accent="Magang">
      <motion.div {...reveal} className={`${cardClass} mt-10 p-6 sm:p-8`}>
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex items-start gap-4"><div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400"><SatelliteDish size={32} /></div><div><p className="text-sm text-cyan-400">Praktik Kerja Lapangan</p><h3 className="mt-2 text-2xl font-bold">PT Bintang Komunikasi Utama</h3><p className="mt-3 flex items-center gap-2 text-sm text-slate-400"><CalendarDays size={17} />18 Februari – 7 Agustus 2026</p></div></div>
          <div className="flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-300"><Award size={20} />Predikat Amat Baik</div>
        </div>
        <p className="mt-6 leading-relaxed text-slate-400">Kegiatan magang memberikan pengalaman praktik dalam monitoring dan penanganan gangguan sistem komunikasi satelit VSAT, serta pemahaman mengenai operasional perangkat jaringan telekomunikasi.</p>
        <div className="mt-7 grid gap-6 lg:grid-cols-2">
          <div><h4 className="mb-4 font-semibold">Ruang Lingkup Kegiatan</h4><ul className="list-disc space-y-2 pl-5 text-slate-300"><li>Monitoring sistem komunikasi satelit VSAT.</li><li>Analisis parameter monitoring perangkat.</li><li>Identifikasi gangguan dan pembelajaran troubleshooting.</li><li>Pelatihan pengaturan IP SCC, pengecekan perangkat, dan penyambungan kabel.</li></ul></div>
          <div className="rounded-xl border border-white/10 bg-[#080F1E]/70 p-5"><p className="text-xs tracking-widest text-cyan-400">TOPIK LAPORAN MAGANG</p><h4 className="mt-3 font-semibold leading-relaxed">Evaluasi Kinerja Sistem VSAT Berdasarkan Parameter Monitoring sebagai Dasar Penanganan Gangguan</h4><p className="mt-3 text-sm text-slate-400">Kajian parameter monitoring untuk mendukung evaluasi dan penanganan gangguan komunikasi satelit.</p></div>
        </div>
        <div className="mt-7"><Tags items={['VSAT','Network Monitoring','Troubleshooting','Satellite Communication','Teamwork']} /></div>
      </motion.div>
      <Gallery photos={internshipPhotos} title="Dokumentasi Kegiatan Magang" />
    </Section>
    {/* ORGANISASI */}
    <Section id="organization" label="KEPEMIMPINAN DAN ORGANISASI" title="Pengalaman" accent="Organisasi">
      <motion.div {...reveal} className={`${cardClass} mt-10 p-6 sm:p-8`}>
        <div className="flex items-start gap-4"><div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400"><ShieldCheck size={32} /></div><div><p className="text-sm text-cyan-400">Organisasi Kemahasiswaan</p><h3 className="mt-2 text-2xl font-bold">Resimen Mahasiswa Politeknik Negeri Semarang</h3></div></div>
        <p className="mt-6 leading-relaxed text-slate-400">Pengalaman berorganisasi menjadi sarana untuk mengembangkan kedisiplinan, tanggung jawab, kerja sama tim, dan kepemimpinan di lingkungan kampus.</p>
        <div className="mt-8 space-y-6 border-l border-cyan-400/30 pl-5">
          {[
            ['Februari 2025', 'Kepala Intelijen dan Pengamanan', 'Pengalaman kepengurusan di bidang intelijen dan pengamanan organisasi.'],
            ['Maret 2024 – Februari 2025', 'Kepala Provost', 'Pengalaman kepengurusan di bidang kedisiplinan organisasi.'],
            ['28 Januari – 7 Februari 2024', 'Pendidikan Dasar Resimen Mahasiswa', 'Peserta DIKSAR di Rindam IV/Diponegoro, Magelang.'],
            ['26–28 Agustus 2025', 'Panitia Latihan Dasar Kedisiplinan (LDK)', 'Berpartisipasi sebagai panitia kegiatan LDK Politeknik Negeri Semarang.'],
          ].map(([date, role, description]) => <div key={role} className="relative"><span className="absolute -left-[26px] top-1 h-3 w-3 rounded-full bg-cyan-400" /><p className="text-sm text-cyan-400">{date}</p><h4 className="mt-1 text-lg font-semibold">{role}</h4><p className="mt-1 text-sm leading-relaxed text-slate-400">{description}</p></div>)}
        </div>
        <div className="mt-7"><Tags items={['Kepemimpinan','Kedisiplinan','Tanggung Jawab','Kerja Sama Tim','Komunikasi']} /></div>
      </motion.div>
      <Gallery photos={organizationPhotos} title="Dokumentasi Organisasi" />
    </Section>
    {/* PROYEK MATA KULIAH */}
    <Section id="projects" label="PORTOFOLIO AKADEMIK" title="Proyek" accent="Mata Kuliah"><AcademicProjects reduceMotion={reduceMotion} /></Section>
    {/* SERTIFIKAT */}
    <Section id="certificates" label="PENGHARGAAN DAN PELATIHAN" title="Galeri" accent="Sertifikat"><CertificateGallery reduceMotion={reduceMotion} /></Section>
    {/* KONTAK PROFESIONAL DAN CV */}
    <Section id="contact" label="KONTAK" title="Mari" accent="Terhubung">
      <p className="mt-5 max-w-3xl leading-relaxed text-slate-400">Saya terbuka untuk kesempatan belajar, kolaborasi, pengembangan teknologi, serta peluang karier di bidang telekomunikasi dan jaringan.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <motion.div {...reveal} className={`${cardClass} flex flex-col items-start`}>
          <div className="mb-5 rounded-xl bg-cyan-400/10 p-3 text-cyan-400"><Mail size={30} /></div>
          <h3 className="text-xl font-bold">Email Profesional</h3>
          <p className="mt-3 break-all text-slate-300">ocakrasyad@gmail.com</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">Silakan menghubungi saya untuk diskusi, kolaborasi, atau kesempatan profesional.</p>
          <a href="mailto:ocakrasyad@gmail.com" className="mt-6 inline-flex items-center gap-2 rounded-lg border border-cyan-400/50 px-5 py-3 text-sm text-cyan-400 hover:bg-cyan-400/10"><Mail size={18} /> Kirim Email</a>
        </motion.div>
        <motion.div {...reveal} className={`${cardClass} flex flex-col items-start`}>
          <div className="mb-5 rounded-xl bg-cyan-400/10 p-3 text-cyan-400"><Download size={30} /></div>
          <h3 className="text-xl font-bold">Curriculum Vitae</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">Ringkasan pendidikan, pengalaman magang, proyek akademik, organisasi, dan keahlian dalam format PDF.</p>
          <a href="/CV-Muhammad-Sabila-Rasyad.pdf" download className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300"><Download size={18} /> Unduh CV (PDF)</a>
          <a href="/CV-Muhammad-Sabila-Rasyad.pdf" target="_blank" rel="noopener noreferrer" className="mt-4 text-sm text-cyan-400 underline underline-offset-4">Lihat CV</a>
        </motion.div>
      </div>
    </Section>
    <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500"><p>© {new Date().getFullYear()} Muhammad Sabila Rasyad. Hak cipta dilindungi.</p><p className="mt-2">Dibuat dengan React dan Tailwind CSS.</p></footer>
  </div>
}

export default App
