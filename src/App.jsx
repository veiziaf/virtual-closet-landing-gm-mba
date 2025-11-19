import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Smartphone, Camera, Shirt, Sparkles } from 'lucide-react'

export default function App(){
  const cards = [
    { title:'Futuristic Closet', desc:'Interactive preview of the feature.' },
    { title:'Outfit Planning', desc:'Interactive preview of the feature.' },
    { title:'Analytics', desc:'Interactive preview of the feature.' },
    { title:'AI Style Insights', desc:'Smart trend detection and personal outfit recommendations powered by AI.' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-pink-50 to-white text-gray-900 font-sans">
      <nav className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-pink-300 rounded-xl flex items-center justify-center shadow-md">VC</div>
          <strong>Virtual Closet</strong>
        </div>
        <div className="hidden md:flex gap-6">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button className="px-4 py-2 bg-indigo-500 text-white rounded">Sign in</button>
        </div>
      </nav>

      <header className="max-w-5xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center py-12">
        <div>
          <motion.h1 initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:0.7}} className="text-4xl font-extrabold">Your AI‑Powered<br/>Virtual Closet</motion.h1>
          <motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:0.8}} className="mt-6 text-gray-700 max-w-md">Manage your wardrobe, get outfit suggestions, and shop smartly — all in one elegant, personalized app.</motion.p>
          <div className="mt-6 flex gap-4">
            <button className="px-6 py-3 bg-indigo-500 text-white rounded-2xl flex items-center gap-2">Get Started <ArrowRight size={16}/></button>
            <button className="px-6 py-3 bg-white border rounded-2xl">Learn More</button>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-2xl">
          <img src="/hero.png" alt="Hero" className="w-full h-[420px] object-cover" />
        </div>
      </header>

      <section id="features" className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-3 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow"> <Camera size={24}/> <h4 className="mt-3 font-semibold">Scan & Organize</h4><p className="text-sm text-gray-600 mt-2">AI-powered closet scanning with auto-tagging.</p></div>
          <div className="bg-white p-6 rounded-2xl shadow"> <Shirt size={24}/> <h4 className="mt-3 font-semibold">Smart Outfits</h4><p className="text-sm text-gray-600 mt-2">Outfit suggestions for every occasion.</p></div>
          <div className="bg-white p-6 rounded-2xl shadow"> <Sparkles size={24}/> <h4 className="mt-3 font-semibold">Resell & Swap</h4><p className="text-sm text-gray-600 mt-2">Buy, sell, or exchange within your community.</p></div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">Experience the Future of Your Wardrobe</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {cards.map((c,i)=>(
            <motion.div key={i} whileHover={{scale:1.03}} className="rounded-2xl overflow-hidden shadow-lg cursor-pointer">
              <img src="/hero.png" alt={c.title} className="w-full h-40 object-cover"/>
              <div className="p-4 bg-gradient-to-t from-black/30 to-transparent text-white">
                <h4 className="font-semibold">{c.title}</h4>
                <p className="text-sm mt-1">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="py-12 text-center">
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} Virtual Closet — Built with ❤️</p>
      </footer>
    </div>
  )
}
