import React from 'react'
import { motion } from 'framer-motion'

// DessertSection component
// Default export: DessertSection
// Usage:
// import DessertSection from './companets.jsx'
// <DessertSection /> OR <DessertSection desserts={[...your items]} onAddToCart={(item)=>{}} />

export default function DessertSection({
  desserts = [
    {
      id: 1,
      name: "Chocolate Lava Cake",
      desc: "Warm chocolate cake with molten center, served with vanilla ice cream.",
      price: 7.5,
      img: "https://images.unsplash.com/photo-1606755962774-7a3d9b1c5b6b?auto=format&fit=crop&w=800&q=60",
      calories: 420,
    },
    {
      id: 2,
      name: "Classic Tiramisu",
      desc: "Mascarpone, espresso-soaked ladyfingers, dusted with cocoa.",
      price: 6.0,
      img: "https://images.unsplash.com/photo-1617191516202-52f8a9f3f6b1?auto=format&fit=crop&w=800&q=60",
      calories: 350,
    },
    {
      id: 3,
      name: "Lemon Cheesecake",
      desc: "Creamy lemon cheesecake on a buttery graham crust.",
      price: 6.5,
      img: "https://images.unsplash.com/photo-1542327897-2b9d8f1b3f02?auto=format&fit=crop&w=800&q=60",
      calories: 380,
    },
  ],
  onAddToCart = (item) => {
    // default behaviour: just console.log
    console.log('Add to cart:', item)
  },
}) {
  return (
    <section className="py-8 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Desserts</h2>
            <p className="text-sm text-gray-500">Sweet endings — handcrafted daily.</p>
          </div>
          <div className="hidden md:flex gap-2 items-center">
            <button className="px-3 py-1 rounded-lg text-sm border border-gray-200 hover:bg-gray-50">All</button>
            <button className="px-3 py-1 rounded-lg text-sm border border-gray-200 hover:bg-gray-50">Cakes</button>
            <button className="px-3 py-1 rounded-lg text-sm border border-gray-200 hover:bg-gray-50">Ice cream</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {desserts.map((d) => (
            <motion.article
              key={d.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              whileHover={{ scale: 1.02 }}
              className="group bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100"
            >
              <div className="relative h-44 md:h-52 w-full overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 bg-white/80 text-xs rounded-full px-2 py-1 font-medium">{d.calories} cal</div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-lg">{d.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{d.desc}</p>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <div className="text-xl font-bold">${d.price.toFixed(2)}</div>
                    <div className="text-sm text-gray-400">per serving</div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onAddToCart(d)}
                      className="px-3 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg shadow-sm text-sm hover:opacity-95"
                    >
                      Add
                    </button>

                    <button
                      onClick={() => alert(`${d.name} added to favorites ❤️`)}
                      className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"
                      aria-label={`Favorite ${d.name}`}
                    >
                      ❤️
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button className="inline-block px-5 py-3 rounded-xl border border-transparent bg-black text-white text-sm hover:opacity-95">
            View full dessert menu
          </button>
        </div>
      </div>
    </section>
  )
}
