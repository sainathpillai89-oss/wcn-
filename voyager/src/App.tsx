/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Menu, 
  Search, 
  ArrowRight, 
  Palmtree, 
  Mountain, 
  Compass, 
  Landmark, 
  Trees, 
  Star, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Globe, 
  Home, 
  Bookmark, 
  User 
} from 'lucide-react';
import { motion } from 'motion/react';

const CATEGORIES = [
  { id: 'beaches', name: 'Beaches', icon: Palmtree, active: true },
  { id: 'mountains', name: 'Mountains', icon: Mountain },
  { id: 'adventure', name: 'Adventure', icon: Compass },
  { id: 'culture', name: 'Culture', icon: Landmark },
  { id: 'nature', name: 'Nature', icon: Trees },
];

const TRENDING = [
  {
    id: 1,
    title: 'Kyoto Archives',
    location: 'Japan',
    rating: 4.9,
    price: '$1,200',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfgDf0-MozFTb7ui77Lkezgv_rEO6wwS0P4epfxfPU-MIKibizFUxTsGSwxXNJW8vIJkV949Bh8oW7G_XbuBbVMpMYHcwLQBFN4TTa6UGOOzW4b5qYQTE41j5VFP4cx8lh89gaJdTle2lvX_VdbUjhvnjgvrlY4KgfTNptomF3gHeZS3wEsQdo4i_tRnhf-h9CpK3y2j2FEbIvw9OLZN-9uKH_bFyJeR0wr3vv-1_vBXguNIVWHgKlt2uCzOVi4gp4L-82vgPNPVo',
    large: true
  },
  {
    id: 2,
    title: 'Santorini Blue',
    location: 'Greece',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtfDKwsdGehnx8kGKM-P0ECJv2t1gtyTSQmsviBdgJ1NILLmMChr5EtzK_UKbw4RfduwJnpCusQTyFtwZ7kzikxj2JTOyvMdo5y-aiyqZXqC_2aPVTwp02MpR-OorJu5K9JT-4pIwNR8TKLUh3WsTuayJ0CiWKnWg0jQLsFWxRFpcrbFUnLbVg2Tkf9zr8CBBduQZ5_E0GJoj9DqYFuO6AXWZ4m12qCmFnX5O9Cwo_dtzoRtawuXjolxi1nOPO5hZl0lAeXnDjCNk'
  },
  {
    id: 3,
    title: 'Eternal Agra',
    location: 'India',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvGg7mDrT_k3_vKz6NmMVvD-kQR-f5BvVp6qzYXAoRhnZhnLD7H_FU-TFJgHVxpOFPxCmOj_d0lUKQShz7o2wk_DSAy5tV8IyGZnKQ0y_g1KTL7cmpCTXQZaYqGnWNGFZqgO3wSBVqZZf3zS6ZfDoTJe6koD6wSL0Fl60wsSAPsVcGoo3dO3ZJBwNzDoFa1HVTuDWqXQvBItsr3p-dOeDNWN1tzunSpLVqUNpaVwLQFaKlUPe2O8i1mLfSMzKkE78kb4nRkA6vh14'
  }
];

export default function App() {
  return (
    <div className="min-h-screen pb-32">
      {/* Top App Bar */}
      <header className="fixed top-0 z-50 w-full bg-white/70 backdrop-blur-xl shadow-sm flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-4">
          <button className="text-cyan-900 transition-transform active:scale-90">
            <Menu size={24} />
          </button>
          <span className="font-headline italic text-2xl text-cyan-900 font-bold">Voyager</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-cyan-900 hover:opacity-80 transition-opacity">
            <Search size={24} />
          </button>
        </div>
      </header>

      <main className="pt-24">
        {/* Hero Section */}
        <section className="px-6 mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative w-full h-[540px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRw_c_chgurMmD74IPBCthQd94t5Urw44h9XS6M0y9GIZLTTVcI1SM-_Ni2GCTjBrz_1ox9DgSA6i0l_z6TH4z6jxa050xsNJdPcNiN_ZWhZRYHV5P6qKgHfnCqjD_qH5O4kOl7d6wcrtxNxvlvPX3WDnzm5azw1MDKu6zTkP3kdoSRPCgjIIf5gGa10BNYqEKvpK9-ACl7xfh7ZYmmS5iTrSdR9AzFl0RCR8j0SpF7a-6A7fZkbuekOnCF_3W54tUiJjo1avsyAY" 
              alt="Amalfi Coast"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            {/* Floating Search Bar */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[90%] md:w-2/3">
              <div className="bg-white/70 backdrop-blur-2xl rounded-full h-14 px-6 flex items-center shadow-lg border border-white/20">
                <Search className="text-orange-600 mr-3" size={20} />
                <input 
                  type="text" 
                  placeholder="Where is your soul traveling next?" 
                  className="bg-transparent border-none focus:ring-0 w-full text-slate-900 font-medium placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* Hero Content */}
            <div className="absolute bottom-12 left-8 right-8">
              <span className="inline-block px-3 py-1 bg-orange-600 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest mb-4">
                Featured Destination
              </span>
              <h1 className="font-headline text-5xl md:text-7xl text-white font-bold leading-tight mb-6">
                The Amalfi <br/><span className="italic font-normal">Coastline</span>
              </h1>
              <button className="bg-cyan-700 hover:bg-cyan-800 text-white font-bold px-8 py-4 rounded-full flex items-center gap-2 transition-all shadow-lg group">
                Explore Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </div>
          </motion.div>
        </section>

        {/* Category Scrubber */}
        <section className="mb-12">
          <div className="px-6 mb-6">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-orange-700 mb-1 block">Curated Styles</span>
            <h2 className="font-headline text-3xl font-bold">Find your rhythm</h2>
          </div>
          <div className="flex overflow-x-auto gap-4 px-6 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button 
                key={cat.id}
                className={`flex-shrink-0 px-8 py-3 rounded-full flex items-center gap-2 transition-all ${
                  cat.active 
                    ? 'bg-cyan-700 text-white shadow-md shadow-cyan-700/20' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <cat.icon size={18} />
                <span className="text-sm font-bold">{cat.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Trending Bento Grid */}
        <section className="px-6 mb-16">
          <div className="mb-8">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-orange-700 mb-1 block">Global Favorites</span>
            <h2 className="font-headline text-3xl font-bold">Trending Journeys</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Large Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-7 relative group overflow-hidden rounded-2xl shadow-md h-[400px] md:h-[600px]"
            >
              <img 
                src={TRENDING[0].image} 
                alt={TRENDING[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white/70 text-xs font-bold tracking-widest uppercase mb-1">{TRENDING[0].location}</p>
                <h3 className="font-headline text-3xl text-white font-bold mb-4">{TRENDING[0].title}</h3>
                <div className="flex items-center gap-4">
                  <span className="text-white text-sm flex items-center gap-1">
                    <Star size={14} className="fill-orange-500 text-orange-500" /> {TRENDING[0].rating}
                  </span>
                  <span className="text-white/60 text-sm">from {TRENDING[0].price}</span>
                </div>
              </div>
            </motion.div>

            {/* Side Cards */}
            <div className="md:col-span-5 flex flex-col gap-6">
              {TRENDING.slice(1).map((item, idx) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex-1 relative group overflow-hidden rounded-2xl shadow-md min-h-[200px]"
                >
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white/70 text-[10px] font-bold tracking-widest uppercase mb-1">{item.location}</p>
                    <h3 className="font-headline text-xl text-white font-bold">{item.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Exclusive Experiences */}
        <section className="bg-slate-50 py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Sparkles className="text-orange-600 mx-auto mb-6" size={48} />
            <h2 className="font-headline text-4xl font-bold mb-6">Escape the Ordinary</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              We believe travel is an art. Our "Modern Archivist" collections bring you closer to the soul of every city, beyond the tourist trails.
            </p>
            <div className="flex flex-wrap justify-center gap-12">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
                  <CheckCircle2 className="text-cyan-700" size={24} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Curated</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
                  <Clock className="text-cyan-700" size={24} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Flexible</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
                  <Globe className="text-cyan-700" size={24} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Global</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-8 pb-8 pt-4 bg-white/80 backdrop-blur-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)] rounded-t-[2.5rem]">
        <a href="#" className="flex flex-col items-center justify-center bg-orange-600 text-white rounded-full p-4 shadow-lg shadow-orange-600/20">
          <Home size={24} fill="currentColor" />
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-slate-400 p-4 hover:text-cyan-700 transition-colors">
          <Search size={24} />
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-slate-400 p-4 hover:text-cyan-700 transition-colors">
          <Bookmark size={24} />
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-slate-400 p-4 hover:text-cyan-700 transition-colors">
          <User size={24} />
        </a>
      </nav>
    </div>
  );
}
