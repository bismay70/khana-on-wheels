'use client'
import React, { useState } from 'react'
import { motion } from "motion/react"
import { 
  IndianRupee, Package, Truck, Users, 
  LayoutDashboard, ShoppingCart, Activity, RefreshCcw, 
  Settings, HelpCircle, FileText, Blocks, ArrowUpRight, ArrowDownRight
} from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { useRouter, usePathname } from 'next/navigation'
import Image from 'next/image'

type propType = {
  earning: {
    today: number,
    sevenDays: number,
    total: number
  },
  stats: {
    title: string;
    value: number;
  }[],
  chartData: {
    day: string;
    orders:number;
}[]
}

export default function AdminDashboardClient({ earning, stats ,chartData}: propType) {
  const router = useRouter()
  const pathname = usePathname()
  
  const [filter, setFilter] = useState<"today" | "sevenDays" | "total">("total")

  const currenEarning = filter === "today" ? earning.today
    : filter === "sevenDays" ? earning.sevenDays
      : earning.total

  const title = filter === "today" ? "Today's Earning"
    : filter === "sevenDays" ? "Last 7 Days Earning"
      : "Total Earning"
      
  const sidebarMenu = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin', active: true },
    { name: 'Add Grocery', icon: Blocks, path: '/admin/add-grocery' },
    { name: 'Manage Orders', icon: FileText, path: '/admin/manage-orders' },
    { name: 'Analytics', icon: Activity, path: '#' },
    { name: 'Customers', icon: Users, path: '#' },
  ]

  const settingsMenu = [
    { name: 'Settings', icon: Settings, path: '#' },
    { name: 'Help Desk', icon: HelpCircle, path: '#' },
  ]

  return (
    <div className='min-h-screen bg-[#F5F6FA] flex font-sans lg:pt-24 xl:pt-28 pt-20 px-4'>
      
      {/* Sidebar - Desktop Only for now to keep it clean, Nav.tsx handles mobile */}
      <div className="hidden lg:flex w-64 flex-col bg-white rounded-3xl p-6 mr-6 shadow-sm border border-gray-100 mb-8 max-h-[calc(100vh-120px)] sticky top-28 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="flex items-center gap-3 mb-10 pl-2 text-green-600 font-bold text-xl">
           <ShoppingBasketIcon className="w-8 h-8" />
           <span>KhanaOnWheels</span>
        </div>
        
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 pl-2">Menu</div>
        <div className="flex flex-col gap-2 mb-8">
            {sidebarMenu.map((item) => (
                <button 
                  key={item.name}
                  onClick={() => router.push(item.path)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all text-sm font-medium ${
                      item.active || pathname === item.path 
                        ? "bg-green-600 text-white shadow-[0_8px_16px_-6px_rgba(22,163,74,0.4)]" 
                        : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                    <item.icon className={`w-5 h-5 ${item.active ? "text-white" : "text-gray-400"}`} />
                    {item.name}
                </button>
            ))}
        </div>

        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 pl-2">General</div>
        <div className="flex flex-col gap-2 mt-auto">
            {settingsMenu.map((item) => (
                <button 
                  key={item.name}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                    <item.icon className="w-5 h-5 text-gray-400" />
                    {item.name}
                </button>
            ))}
        </div>
      </div>

      {/* Main Content */}
      <div className='flex-1 lg:max-w-[calc(100%-280px)]'>
        <div className="mb-6 flex items-center justify-between">
           <h1 className="text-3xl font-extrabold text-gray-900">Admin Dashboard</h1>
        </div>
        
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 text-center sm:text-left'>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl font-bold text-gray-800"
          >
            Sales Overview
          </motion.h2>

          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
             <span className="text-gray-500 text-sm">📅 Filters:</span>
             <select className='bg-transparent text-gray-700 text-sm font-medium outline-none cursor-pointer'
                onChange={(e) => setFilter(e.target.value as any)}
                value={filter}
             >
                <option value="today">Today</option>
                <option value="sevenDays">Last 7 Days</option>
                <option value="total">Total Lifetime</option>
             </select>
          </div>
        </div>

        {/* Top Stats Cards */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
          {/* Total Sales */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50 flex flex-col justify-between"
          >
              <div className="flex justify-between items-start mb-4">
                  <span className="text-gray-500 font-medium">Total Orders</span>
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                     <ShoppingCart className="w-5 h-5 text-gray-600" />
                  </div>
              </div>
              <div className="flex items-end gap-3 mb-2">
                 <h2 className="text-4xl font-bold text-gray-800">{stats[0].value.toLocaleString()}</h2>
              </div>
              <p className="text-sm text-gray-400 mt-2">All recorded orders</p>
          </motion.div>

          {/* New Customer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50 flex flex-col justify-between"
          >
              <div className="flex justify-between items-start mb-4">
                  <span className="text-gray-500 font-medium">Total Customers</span>
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                     <Users className="w-5 h-5 text-gray-600" />
                  </div>
              </div>
              <div className="flex items-end gap-3 mb-2">
                 <h2 className="text-4xl font-bold text-gray-800">{stats[1].value.toLocaleString()}</h2>
              </div>
              <p className="text-sm text-gray-400 mt-2">Active platform users</p>
          </motion.div>

          {/* Return Products (Mapped to Pending Deliveries) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50 flex flex-col justify-between"
          >
              <div className="flex justify-between items-start mb-4">
                  <span className="text-gray-500 font-medium">Pending Deliveries</span>
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                     <Package className="w-5 h-5 text-gray-600" />
                  </div>
              </div>
              <div className="flex items-end gap-3 mb-2">
                 <h2 className="text-4xl font-bold text-gray-800">{stats[2].value.toLocaleString()}</h2>
              </div>
              <p className="text-sm text-gray-400 mt-2">Needs processing</p>
          </motion.div>

          {/* Total Revenue */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50 flex flex-col justify-between"
          >
              <div className="flex justify-between items-start mb-4">
                  <span className="text-gray-500 font-medium">{title}</span>
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                     <IndianRupee className="w-5 h-5 text-gray-600" />
                  </div>
              </div>
              <div className="flex items-end gap-3 mb-2">
                 <h2 className="text-4xl font-bold text-gray-800">
                    <span className="text-xl text-gray-400 mr-1">₹</span>
                    {currenEarning.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                 </h2>
              </div>
              <p className="text-sm text-gray-400 mt-2">Based on selected filter</p>
          </motion.div>
        </div>

        {/* Charts Row */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10'>
          
          {/* Revenue/Orders Analytics Bar Chart */}
          <motion.div 
             initial={{ opacity: 0, y: 15 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.5 }}
             className='bg-white rounded-3xl shadow-sm border border-gray-100/50 p-6'
          >
            <div className="flex justify-between items-center mb-8">
               <h2 className='text-lg font-bold text-gray-800'>Order Analytics</h2>
               <span className="text-sm font-medium text-gray-500 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">Last 7 Days</span>
            </div>
            
            <ResponsiveContainer width="100%" height={260}>
                <BarChart data={chartData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="#f1f1f1" vertical={false} strokeDasharray="3 3" />
                  <XAxis 
                     dataKey="day" 
                     axisLine={false} 
                     tickLine={false} 
                     tick={{ fill: '#9ca3af', fontSize: 13 }} 
                     dy={10} 
                  />
                  <Tooltip 
                     cursor={{ fill: 'transparent' }}
                     contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="orders" fill="#16A34A" radius={[12, 12, 12, 12]} barSize={40} />
                </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Simple Recent Activity Block (Since table data doesn't exist yet) */}
          <motion.div 
             initial={{ opacity: 0, y: 15 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.6 }}
             className='bg-white rounded-3xl shadow-sm border border-gray-100/50 p-6 flex flex-col'
          >
            <div className="flex justify-between items-center mb-6">
               <h2 className='text-lg font-bold text-gray-800'>Quick Actions</h2>
            </div>
            
            <div className="flex-1 flex flex-col justify-center gap-4">
                <div 
                   onClick={() => router.push('/admin/manage-orders')}
                   className="flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-green-50 border border-gray-100 transition-colors cursor-pointer group"
                >
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-green-600">
                       <FileText className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800">Process Orders</h3>
                        <p className="text-sm text-gray-500">View and update pending deliveries</p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 ml-auto text-gray-400 group-hover:text-green-600" />
                </div>

                <div 
                   onClick={() => router.push('/admin/add-grocery')}
                   className="flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-green-50 border border-gray-100 transition-colors cursor-pointer group"
                >
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-green-600">
                       <Blocks className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800">Add Inventory</h3>
                        <p className="text-sm text-gray-500">Update the grocery catalog</p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 ml-auto text-gray-400 group-hover:text-green-600" />
                </div>
            </div>

          </motion.div>

        </div>
      </div>
    </div>
  )
}

function ShoppingBasketIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m15 11-1 9" />
            <path d="m19 11-4-7" />
            <path d="M2 11h20" />
            <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
            <path d="M4.5 15.5h15" />
            <path d="m5 11 4-7" />
            <path d="m9 11 1 9" />
        </svg>
    )
}
