import React from 'react'
import HeroSection from './HeroSection'
import CategorySlider from './CategorySlider'
import connectDb from '@/lib/db'
import { IGrocery } from '@/models/grocery.model'
import GroceryItemCard from './GroceryItemCard'
import StaticProductCard from './StaticProductCard'
import { Leaf, Zap, ShieldCheck } from 'lucide-react'

// 20 demo products with free Pixabay/Unsplash image URLs
// Used when DB has no groceries yet (or as "Featured" row always visible)
const FEATURED_PRODUCTS = [
  // ── local assets ──────────────────────────────────────────────────────────
  { _id: 'demo-1',  name: 'Amul Gold Milk',       category: 'Dairy & Eggs',        price: '62',  unit: '500 ml', image: '/1.png' },
  { _id: 'demo-2',  name: 'Ripe Bananas',         category: 'Fruits & Vegetables', price: '40',  unit: '6 pcs',  image: '/2.png' },

  // ── red apples ────────────────────────────────────────────────────────────
  { _id: 'demo-3',  name: 'Red Apples',           category: 'Fruits & Vegetables', price: '120', unit: '1 kg',   image: 'https://cdn.pixabay.com/photo/2016/01/05/13/58/apple-1122537_1280.jpg' },
  { _id: 'demo-4',  name: 'Tropicana Orange',     category: 'Beverages',           price: '90',  unit: '1 L',    image: 'https://cdn.pixabay.com/photo/2016/07/21/11/17/drink-1532300_1280.jpg' },

  // ── orange juice ──────────────────────────────────────────────────────────
  { _id: 'demo-5',  name: 'Fresh Orange Juice',   category: 'Beverages',           price: '75',  unit: '1 L',    image: 'https://cdn.pixabay.com/photo/2017/05/11/19/44/fresh-squeezed-2305192_1280.jpg' },
  { _id: 'demo-6',  name: 'Royal Gala Apples',    category: 'Fruits & Vegetables', price: '140', unit: '6 pcs',  image: 'https://cdn.pixabay.com/photo/2017/09/26/13/40/apple-2788599_1280.jpg' },

  // ── rest of grocery items ─────────────────────────────────────────────────
  { _id: 'demo-7',  name: 'Fresh Tomatoes',       category: 'Fruits & Vegetables', price: '30',  unit: '500 g',  image: 'https://cdn.pixabay.com/photo/2017/10/09/19/24/tomatoes-2834549_1280.jpg' },
  { _id: 'demo-8',  name: 'Green Spinach',        category: 'Fruits & Vegetables', price: '20',  unit: '250 g',  image: 'https://cdn.pixabay.com/photo/2016/08/09/10/30/spinach-1580834_1280.jpg' },
  { _id: 'demo-9',  name: 'Organic Carrots',      category: 'Fruits & Vegetables', price: '45',  unit: '1 kg',   image: 'https://cdn.pixabay.com/photo/2018/09/23/18/30/carrots-3698485_1280.jpg' },
  { _id: 'demo-10', name: 'Red Bell Pepper',      category: 'Fruits & Vegetables', price: '60',  unit: '3 pcs',  image: 'https://cdn.pixabay.com/photo/2016/08/23/08/39/pepper-1612278_1280.jpg' },
  { _id: 'demo-11', name: 'Broccoli',             category: 'Fruits & Vegetables', price: '55',  unit: '500 g',  image: 'https://cdn.pixabay.com/photo/2016/03/05/22/09/broccoli-1238250_1280.jpg' },
  { _id: 'demo-12', name: 'Fresh Mangoes',        category: 'Fruits & Vegetables', price: '90',  unit: '1 kg',   image: 'https://cdn.pixabay.com/photo/2019/06/23/13/16/mangoes-4294439_1280.jpg' },
  { _id: 'demo-13', name: 'Farm Eggs',            category: 'Dairy & Eggs',        price: '75',  unit: '12 pcs', image: 'https://cdn.pixabay.com/photo/2018/06/02/19/26/egg-3449506_1280.jpg' },
  { _id: 'demo-14', name: 'Basmati Rice',         category: 'Rice & Grains',       price: '110', unit: '1 kg',   image: 'https://cdn.pixabay.com/photo/2019/11/05/05/56/rice-4602365_1280.jpg' },
  { _id: 'demo-15', name: 'Whole Wheat Atta',     category: 'Rice & Grains',       price: '85',  unit: '1 kg',   image: 'https://cdn.pixabay.com/photo/2016/06/09/00/08/flour-1445091_1280.jpg' },
  { _id: 'demo-16', name: 'Yellow Lentils (Dal)', category: 'Rice & Grains',       price: '70',  unit: '500 g',  image: 'https://cdn.pixabay.com/photo/2016/10/02/15/35/lentils-1708105_1280.jpg' },
  { _id: 'demo-17', name: 'Turmeric Powder',      category: 'Spices & Masalas',    price: '35',  unit: '100 g',  image: 'https://cdn.pixabay.com/photo/2015/09/02/13/06/spice-918633_1280.jpg' },
  { _id: 'demo-18', name: 'Mixed Nuts',           category: 'Snacks',              price: '180', unit: '200 g',  image: 'https://cdn.pixabay.com/photo/2016/07/22/01/55/mixed-nuts-1534197_1280.jpg' },
  { _id: 'demo-19', name: 'Cucumber',             category: 'Fruits & Vegetables', price: '25',  unit: '2 pcs',  image: 'https://cdn.pixabay.com/photo/2016/08/11/08/35/cucumber-1584649_1280.jpg' },
  { _id: 'demo-20', name: 'Strawberries',         category: 'Fruits & Vegetables', price: '99',  unit: '250 g',  image: 'https://cdn.pixabay.com/photo/2018/08/23/22/48/strawberry-3626919_1280.jpg' },
]

async function UserDashboard({ groceryList }: { groceryList: IGrocery[] }) {
  await connectDb()
  const plainGrocery: any[] = JSON.parse(JSON.stringify(groceryList))

  // Show DB items when available, otherwise fall back to demo products
  const showDemoProducts = plainGrocery.length === 0

  return (
    <>
      <HeroSection />

      {/* ── Tagline strip ── */}
      <section className="bg-[#f5f0e8] py-14 px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-green-700 mb-3">Why KwickKart?</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight max-w-2xl mx-auto">
          Fresh, natural groceries for living your best.
        </h2>
        <p className="mt-5 text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
          Every item on KwickKart is sourced from trusted local farms and delivered to your door in under 10 minutes — no preservatives, no compromise.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-left">
          {[
            { icon: Leaf,       title: '100% Organic',    desc: 'Certified fresh produce sourced daily from local farms.',       color: 'text-green-600 bg-green-50' },
            { icon: Zap,        title: '10-Min Delivery', desc: 'Real-time tracking from checkout to your doorstep.',            color: 'text-yellow-600 bg-yellow-50' },
            { icon: ShieldCheck,title: 'Quality Assured', desc: 'Every product passes a freshness check before dispatch.',       color: 'text-blue-600 bg-blue-50' },
          ].map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="flex gap-4 items-start p-5 rounded-2xl bg-white shadow-sm border border-gray-100">
              <div className={`p-3 rounded-xl ${color} shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Category slider ── */}
      <section id="categories" className="py-10 bg-white">
        <CategorySlider />
      </section>

      {/* ── Featured / Demo products (always visible) ── */}
      <section className="w-[90%] md:w-[80%] mx-auto mt-4 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Featured Products</h2>
            <p className="text-sm text-gray-400 mt-1">Hand-picked fresh items for you</p>
          </div>
          <span className="text-sm text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full border border-green-100">
            {FEATURED_PRODUCTS.length} items
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
          {FEATURED_PRODUCTS.map((item) => (
            <StaticProductCard key={item._id} item={item} />
          ))}
        </div>
      </section>

      {/* ── Live DB products (only when DB has items) ── */}
      {!showDemoProducts && (
        <section id="products" className="w-[90%] md:w-[80%] mx-auto mt-8 pb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Popular Items</h2>
              <p className="text-sm text-gray-400 mt-1">From your store catalog</p>
            </div>
            <span className="text-sm text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full border border-green-100">
              {plainGrocery.length} products
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {plainGrocery.map((item: any, index: number) => (
              <GroceryItemCard key={index} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* bottom padding when only demo shown */}
      {showDemoProducts && <div className="pb-16" />}
    </>
  )
}

export default UserDashboard
