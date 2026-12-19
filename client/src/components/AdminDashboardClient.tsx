'use client'
import React, { useState } from 'react'
import { motion } from 'motion/react'
import {
  IndianRupee, Package, Users, LayoutDashboard, ShoppingCart,
  Activity, Settings, HelpCircle, FileText, Blocks, ArrowUpRight,
  Home, BarChart3, PlusCircle, ClipboardList, RefreshCw, LifeBuoy,
  ScrollText, Menu, X, ChevronRight
} from 'lucide-react'
import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis
} from 'recharts'
import { useRouter, usePathname } from 'next/navigation'

type PropType = {
  earning: { today: number; sevenDays: number; total: number }
  stats: { title: string; value: number }[]
  chartData: { day: string; orders: number }[]
}

export default function AdminDashboardClient({ earning, stats, chartData }: PropType) {
  const router = useRouter()
  const pathname = usePathname()
  const [filter, setFilter] = useState<'today' | 'sevenDays' | 'total'>('total')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const currentEarning =
    filter === 'today' ? earning.today
    : filter === 'sevenDays' ? earning.sevenDays
    : earning.total

  const earningLabel =
    filter === 'today' ? "Today's Earning"
    : filter === 'sevenDays' ? 'Last 7 Days'
    : 'Total Earning'

  const navItems = [
    { name: 'Dashboard',     icon: Home,          path: '/' },
    { name: 'Add Grocery',   icon: PlusCircle,    path: '/admin/add-grocery' },
    { name: 'View Grocery',  icon: Blocks,        path: '/admin/view-grocery' },
    { name: 'Manage Orders', icon: ClipboardList, path: '/admin/manage-orders' },
    { name: 'Analytics',     icon: BarChart3,     path: '#' },
    { name: 'Customers',     icon: Users,         path: '#' },
  ]

  const bottomItems = [
    { name: 'Settings',   icon: Settings,  path: '#' },
    { name: 'Operations Support', icon: LifeBuoy, path: '#' },
    { name: 'Logs',       icon: ScrollText, path: '#' },
  ]

  const statCards = [
    { label: 'Total Orders',      value: stats[0]?.value ?? 0, icon: ShoppingCart,  sub: 'All recorded orders' },
    { label: 'Total Customers',   value: stats[1]?.value ?? 0, icon: Users,         sub: 'Active platform users' },
    { label: 'Pending Deliveries',value: stats[2]?.value ?? 0, icon: Package,       sub: 'Needs processing' },
    { label: earningLabel,        value: currentEarning,       icon: IndianRupee,   sub: 'Based on filter', isRupee: true },
  ]

  const Sidebar = () => (
    <aside className="w-64 bg-[#1E3A2B] text-white flex flex-col h-full flex-shrink-0 shadow-xl">
      {/* Header */}
      <div className="p-6 flex items-center gap-3 border-b border-white/10">
        <div className="bg-[#14261C] p-2 rounded-lg">
          <ShoppingCart className="w-6 h-6 text-emerald-400" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight">KwickKart</h1>
          <p className="text-[10px] text-emerald-400 font-bold tracking-widest uppercase mt-0.5">
            Store Operations
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-5 flex flex-col gap-1 px-4 overflow-y-auto">
        <p className="text-[9px] font-bold tracking-widest text-white/30 uppercase px-4 mb-2">Menu</p>
        {navItems.map((item) => {
          const active = pathname === item.path
          return (
            <button
              key={item.name}
              onClick={() => { router.push(item.path); setSidebarOpen(false) }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all w-full text-left
                ${active
                  ? 'bg-emerald-500/20 text-emerald-400 border-l-4 border-emerald-400 pl-3'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {item.name}
            </button>
          )
        })}

        <div className="border-t border-white/10 my-4" />

        <p className="text-[9px] font-bold tracking-widest text-white/30 uppercase px-4 mb-2">General</p>
        {bottomItems.map((item) => (
          <button
            key={item.name}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/50 hover:bg-white/5 hover:text-white transition-all w-full text-left"
          >
            <item.icon className="w-4 h-4 shrink-0" />
            {item.name}
          </button>
        ))}
      </nav>

      {/* Footer CTA */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={() => router.push('/admin/manage-orders')}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" /> Process Orders
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex h-screen w-screen font-sans text-[#1E3A2B] overflow-hidden pt-16">

      {/* Desktop sidebar */}
      <div className="hidden lg:flex">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[200] flex lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 h-full">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">

        {/* Dot-pattern background */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage: 'radial-gradient(#CBD5E1 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
            opacity: 0.4,
          }}
        />

        {/* Inner top bar */}
        <header className="h-16 bg-[#1E3A2B] flex items-center justify-between px-6 text-white z-10 flex-shrink-0 shadow-md">
          <div className="flex items-center gap-4">
            <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="font-bold text-base leading-none">Admin Dashboard</h2>
              <p className="text-[11px] text-white/50 mt-0.5">Store overview & analytics</p>
            </div>
          </div>

          {/* Earning filter */}
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
            <span className="text-xs text-white/50">Period:</span>
            <select
              className="bg-transparent text-white text-xs font-semibold outline-none cursor-pointer"
              value={filter}
              onChange={(e) => setFilter(e.target.value as typeof filter)}
            >
              <option value="today" className="text-gray-800">Today</option>
              <option value="sevenDays" className="text-gray-800">Last 7 Days</option>
              <option value="total" className="text-gray-800">All Time</option>
            </select>
          </div>
        </header>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto relative z-10 p-6">

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            {statCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{card.label}</span>
                  <div className="w-9 h-9 rounded-xl bg-[#F4F7F5] border border-[#e2e8e4] flex items-center justify-center">
                    <card.icon className="w-4 h-4 text-[#1E3A2B]" />
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-[#1E3A2B]">
                  {card.isRupee && <span className="text-lg text-gray-400 mr-0.5">₹</span>}
                  {card.isRupee
                    ? card.value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                    : card.value.toLocaleString()}
                </div>
                <p className="text-xs text-gray-400">{card.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">

            {/* Bar chart */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-800">Order Analytics</h3>
                <span className="text-xs font-medium text-gray-500 bg-[#F4F7F5] px-3 py-1 rounded-full border border-gray-200">
                  Last 7 Days
                </span>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="#f1f5f1" vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={8} />
                  <Tooltip
                    cursor={{ fill: '#f0fdf4' }}
                    contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                  />
                  <Bar dataKey="orders" fill="#10B981" radius={[8, 8, 8, 8]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Quick actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col"
            >
              <h3 className="font-bold text-gray-800 mb-5">Quick Actions</h3>
              <div className="flex flex-col gap-3 flex-1 justify-center">
                {[
                  { label: 'Process Orders', sub: 'View and update pending deliveries', icon: FileText, path: '/admin/manage-orders' },
                  { label: 'Add Inventory',  sub: 'Update the grocery catalog',          icon: Blocks,    path: '/admin/add-grocery' },
                  { label: 'View Grocery',   sub: 'Browse and edit existing items',       icon: Activity,  path: '/admin/view-grocery' },
                ].map((action) => (
                  <button
                    key={action.label}
                    onClick={() => router.push(action.path)}
                    className="flex items-center gap-4 p-4 rounded-xl bg-[#F4F7F5] hover:bg-emerald-50 border border-gray-100 hover:border-emerald-200 transition-all group text-left"
                  >
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-600 border border-gray-100">
                      <action.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 text-sm">{action.label}</p>
                      <p className="text-xs text-gray-400">{action.sub}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 transition-colors" />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Summary strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-[#1E3A2B] rounded-2xl p-5 text-white flex flex-wrap gap-6 items-center justify-between"
          >
            <div>
              <p className="text-xs text-white/50 uppercase tracking-wider font-semibold mb-1">Platform Status</p>
              <p className="text-sm font-bold text-emerald-400">● All systems operational</p>
            </div>
            {[
              { label: 'Total Revenue', val: `₹${earning.total.toLocaleString('en-IN')}` },
              { label: 'Orders Today',  val: stats[0]?.value ?? 0 },
              { label: 'Pending',       val: stats[2]?.value ?? 0 },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <span className="text-2xl font-extrabold">{s.val}</span>
                <span className="text-[11px] text-white/40 uppercase tracking-wider">{s.label}</span>
              </div>
            ))}
            <button
              onClick={() => router.push('/admin/manage-orders')}
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 px-5 py-2.5 rounded-xl text-sm font-bold transition-colors"
            >
              <ArrowUpRight className="w-4 h-4" /> Go to Orders
            </button>
          </motion.div>

        </div>
      </div>
    </div>
  )
}
