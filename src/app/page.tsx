'use client'

import { useState } from 'react'
import { WasteLogForm } from '@/components/WasteLogForm'
import { InventoryCard } from '@/components/InventoryCard'
import { Toast } from '@/components/Toast'
import { askAI } from '@/lib/ai'
import { TrendingDown, DollarSign, Calendar, Filter } from 'lucide-react'

interface WasteLog {
  id: string
  ingredientName: string
  category: string
  station: string
  quantity: number
  unit: string
  cost: number
  date: string
  photoUrl?: string
  parLevel: number
  predictedConsumption: number
}

export default function WasteWiseDashboard() {
  const [items, setItems] = useState<WasteLog[]>([
    {
      id: '1',
      ingredientName: 'Atlantic Salmon Fillet',
      category: 'Seafood',
      station: 'Grill',
      quantity: 4.5,
      unit: 'kg',
      cost: 89.50,
      date: '2024-03-15',
      parLevel: 8,
      predictedConsumption: 6.2
    },
    {
      id: '2',
      ingredientName: 'Heirloom Cherry Tomatoes',
      category: 'Produce',
      station: 'Cold Prep',
      quantity: 2.3,
      unit: 'kg',
      cost: 24.30,
      date: '2024-03-14',
      parLevel: 5,
      predictedConsumption: 4.8
    },
    {
      id: '3',
      ingredientName: 'Heavy Cream 36%',
      category: 'Dairy',
      station: 'Pastry',
      quantity: 1.2,
      unit: 'L',
      cost: 12.80,
      date: '2024-03-14',
      parLevel: 10,
      predictedConsumption: 8.5
    },
    {
      id: '4',
      ingredientName: 'Wild Mushroom Mix',
      category: 'Produce',
      station: 'Hot Line',
      quantity: 1.8,
      unit: 'kg',
      cost: 45.90,
      date: '2024-03-13',
      parLevel: 3,
      predictedConsumption: 2.9
    },
    {
      id: '5',
      ingredientName: 'Prime Ribeye Steak',
      category: 'Meat',
      station: 'Grill',
      quantity: 3.2,
      unit: 'kg',
      cost: 128.00,
      date: '2024-03-13',
      parLevel: 6,
      predictedConsumption: 5.5
    },
    {
      id: '6',
      ingredientName: 'Artisan Mixed Greens',
      category: 'Produce',
      station: 'Cold Prep',
      quantity: 0.8,
      unit: 'kg',
      cost: 18.40,
      date: '2024-03-12',
      parLevel: 4,
      predictedConsumption: 3.8
    },
    {
      id: '7',
      ingredientName: 'Goat Cheese Log',
      category: 'Dairy',
      station: 'Cold Prep',
      quantity: 0.5,
      unit: 'kg',
      cost: 22.60,
      date: '2024-03-12',
      parLevel: 2,
      predictedConsumption: 1.8
    },
    {
      id: '8',
      ingredientName: 'Black Truffle Oil',
      category: 'Pantry',
      station: 'Hot Line',
      quantity: 0.2,
      unit: 'L',
      cost: 67.20,
      date: '2024-03-11',
      parLevel: 1,
      predictedConsumption: 0.8
    }
  ])
  
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [filterCategory, setFilterCategory] = useState('All')
  const [filterStation, setFilterStation] = useState('All')
  const [monthlyBudget] = useState(5000)
  const [toast, setToast] = useState<{message: string, type: 'success'} | null>(null)
  const [aiLoading, setAiLoading] = useState<string | null>(null)

  const totalWaste = items.reduce((sum, item) => sum + item.cost, 0)
  const budgetRemaining = monthlyBudget - totalWaste
  const percentUsed = (totalWaste / monthlyBudget) * 100

  const handleSubmit = async (newItem: Omit<WasteLog, 'id'>) => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 800))
    const item: WasteLog = {
      ...newItem,
      id: Date.now().toString()
    }
    setItems([item, ...items])
    setToast({ message: 'Waste log submitted successfully', type: 'success' })
    setShowForm(false)
    setLoading(false)
  }

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id))
    setToast({ message: 'Entry removed from logs', type: 'success' })
  }

  const handleUpdatePar = (id: string, newLevel: number) => {
    setItems(items.map(i => i.id === id ? { ...i, parLevel: newLevel } : i))
    setToast({ message: 'Par level adjusted', type: 'success' })
  }

  const handlePredict = async (id: string) => {
    setAiLoading(id)
    try {
      const item = items.find(i => i.id === id)
      if (!item) return
      
      const prompt = `Analyze waste pattern for ${item.ingredientName}: Current par ${item.parLevel}, wasted ${item.quantity}${item.unit}. Recommend optimal par level.`
      const result = await askAI(prompt, 'You are a restaurant inventory optimization AI.')
      
      const match = result.match(/(\d+(\.\d+)?)/)
      if (match) {
        const prediction = parseFloat(match[1])
        setItems(items.map(i => i.id === id ? { ...i, predictedConsumption: prediction } : i))
        setToast({ message: `AI suggests ${prediction}${item.unit} par level`, type: 'success' })
      }
    } catch (error) {
      setToast({ message: 'Prediction failed', type: 'success' })
    } finally {
      setAiLoading(null)
    }
  }

  const filteredItems = items.filter(item => {
    if (filterCategory !== 'All' && item.category !== filterCategory) return false
    if (filterStation !== 'All' && item.station !== filterStation) return false
    return true
  })

  return (
    <div className="min-h-screen aurora-bg text-white font-sans">
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="mb-8 fade-in-up" style={{'--delay': '0s'} as React.CSSProperties}>
          <h1 className="font-bold mb-2 gradient-text">WasteWise Kitchen</h1>
          <p className="text-emerald-200/80 text-lg">Intelligent inventory management for sustainable kitchens</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-card p-6 hover-lift fade-in-up" style={{'--delay': '0.1s'} as React.CSSProperties}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-200/60 text-sm mb-1">Monthly Waste Cost</p>
                <p className="text-3xl font-bold">${totalWaste.toFixed(2)}</p>
              </div>
              <div className="p-3 bg-emerald-500/20 rounded-2xl">
                <TrendingDown className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6 hover-lift fade-in-up" style={{'--delay': '0.2s'} as React.CSSProperties}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-200/60 text-sm mb-1">Budget Remaining</p>
                <p className="text-3xl font-bold">${budgetRemaining.toFixed(2)}</p>
              </div>
              <div className="p-3 bg-cyan-500/20 rounded-2xl">
                <DollarSign className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6 hover-lift fade-in-up" style={{'--delay': '0.3s'} as React.CSSProperties}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-200/60 text-sm mb-1">Budget Utilized</p>
                <p className="text-3xl font-bold">{percentUsed.toFixed(1)}%</p>
              </div>
              <div className="p-3 bg-blue-500/20 rounded-2xl">
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 mb-8 fade-in-up" style={{'--delay': '0.4s'} as React.CSSProperties}>
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-4 flex-wrap items-center">
              <Filter className="w-5 h-5 text-emerald-400" />
              <select 
                value={filterCategory} 
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-white/5 border border-emerald-500/30 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="All">All Categories</option>
                <option value="Seafood">Seafood</option>
                <option value="Produce">Produce</option>
                <option value="Dairy">Dairy</option>
                <option value="Meat">Meat</option>
                <option value="Pantry">Pantry</option>
              </select>
              
              <select 
                value={filterStation} 
                onChange={(e) => setFilterStation(e.target.value)}
                className="bg-white/5 border border-emerald-500/30 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="All">All Stations</option>
                <option value="Grill">Grill</option>
                <option value="Cold Prep">Cold Prep</option>
                <option value="Hot Line">Hot Line</option>
                <option value="Pastry">Pastry</option>
              </select>
            </div>
            
            <button 
              onClick={() => setShowForm(!showForm)}
              className="btn bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-black font-semibold px-6 py-3 rounded-xl shadow-lg shadow-emerald-500/25 transition-all"
            >
              {showForm ? 'Close Form' : 'Log Waste Entry'}
            </button>
          </div>
        </div>

        {showForm && (
          <div className="mb-8 fade-in-up">
            <WasteLogForm onSubmit={handleSubmit} onCancel={() => setShowForm(false)} />
          </div>
        )}

        {loading && (
          <div className="glass-card p-12 mb-8 flex justify-center items-center">
            <div className="skeleton w-12 h-12 rounded-full"></div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              className="fade-in-up" 
              style={{'--delay': `${0.5 + index * 0.1}s`} as React.CSSProperties}
            >
              <InventoryCard 
                item={item} 
                onDelete={handleDelete}
                onUpdatePar={handleUpdatePar}
                onPredict={handlePredict}
                isLoading={aiLoading === item.id}
              />
            </div>
          ))}
        </div>

        {toast && (
          <Toast 
            message={toast.message} 
            onClose={() => setToast(null)} 
          />
        )}
      </div>
    </div>
  )
}