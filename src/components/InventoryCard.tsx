'use client'

import { useState } from 'react'
import { Trash2, Sparkles, Edit2, Check, X } from 'lucide-react'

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

export function InventoryCard({ 
  item, 
  onDelete, 
  onUpdatePar, 
  onPredict,
  isLoading 
}: { 
  item: WasteLog
  onDelete: (id: string) => void
  onUpdatePar: (id: string, level: number) => void
  onPredict: (id: string) => void
  isLoading: boolean
}) {
  const [editing, setEditing] = useState(false)
  const [parValue, setParValue] = useState(item.parLevel)

  const handleSavePar = () => {
    onUpdatePar(item.id, parValue)
    setEditing(false)
  }

  return (
    <div className="glass-card p-6 hover-lift relative overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-1 bg-emerald-500/20 text-emerald-300 text-xs rounded-full border border-emerald-500/30">
              {item.category}
            </span>
            <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full border border-cyan-500/30">
              {item.station}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-white">{item.ingredientName}</h3>
          <p className="text-sm text-emerald-200/60">{item.date}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-emerald-400">${item.cost.toFixed(2)}</p>
          <p className="text-sm text-emerald-200/60">wasted</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-white/5 rounded-xl p-3">
          <p className="text-xs text-emerald-200/60 mb-1">Quantity Wasted</p>
          <p className="text-lg font-semibold">{item.quantity} {item.unit}</p>
        </div>
        <div className="bg-white/5 rounded-xl p-3">
          <p className="text-xs text-emerald-200/60 mb-1">Current Par Level</p>
          {editing ? (
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="0.1"
                value={parValue}
                onChange={(e) => setParValue(parseFloat(e.target.value))}
                className="w-20 bg-white/10 border border-emerald-500/30 rounded px-2 py-1 text-sm"
              />
              <button onClick={handleSavePar} className="p-1 text-emerald-400 hover:bg-emerald-500/20 rounded">
                <Check className="w-4 h-4" />
              </button>
              <button onClick={() => { setEditing(false); setParValue(item.parLevel) }} className="p-1 text-red-400 hover:bg-red-500/20 rounded">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold">{item.parLevel} {item.unit}</span>
              <button 
                onClick={() => setEditing(true)}
                className="p-1 text-emerald-400 hover:bg-emerald-500/20 rounded transition-colors"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
      
      {item.photoUrl && (
        <div className="mb-4">
          <img src={item.photoUrl} alt={item.ingredientName} className="w-full h-32 object-cover rounded-xl border border-emerald-500/20" />
        </div>
      )}
      
      <div className="flex items-center justify-between pt-4 border-t border-emerald-500/20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
          <span className="text-sm text-cyan-200">
            AI Prediction: {item.predictedConsumption.toFixed(1)} {item.unit}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onPredict(item.id)}
            disabled={isLoading}
            className="btn flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-500 hover:to-blue-500 text-black text-sm font-semibold rounded-lg shadow-lg shadow-cyan-500/25 transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            Predict
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="btn p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}