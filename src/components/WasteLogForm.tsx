'use client'

import { useState } from 'react'
import { Camera, X } from 'lucide-react'

export function WasteLogForm({ onSubmit, onCancel }: { 
  onSubmit: (data: any) => void, 
  onCancel: () => void 
}) {
  const [formData, setFormData] = useState({
    ingredientName: '',
    category: 'Produce',
    station: 'Grill',
    quantity: '',
    unit: 'kg',
    cost: '',
    date: new Date().toISOString().split('T')[0],
    parLevel: '',
    photo: null as File | null
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ingredientName: formData.ingredientName,
      category: formData.category,
      station: formData.station,
      quantity: parseFloat(formData.quantity),
      unit: formData.unit,
      cost: parseFloat(formData.cost),
      date: formData.date,
      parLevel: parseFloat(formData.parLevel) || 0,
      predictedConsumption: 0,
      photoUrl: formData.photo ? URL.createObjectURL(formData.photo) : undefined
    })
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, photo: e.target.files[0] })
    }
  }

  return (
    <div className="glass-card p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold gradient-text">New Waste Log Entry</h3>
        <button onClick={onCancel} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-emerald-200/80 mb-2">Ingredient Name</label>
            <input
              required
              type="text"
              value={formData.ingredientName}
              onChange={(e) => setFormData({ ...formData, ingredientName: e.target.value })}
              className="w-full bg-white/5 border border-emerald-500/30 rounded-xl px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-emerald-400"
              placeholder="e.g., Atlantic Salmon"
            />
          </div>
          
          <div>
            <label className="block text-sm text-emerald-200/80 mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full bg-white/5 border border-emerald-500/30 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
            >
              <option value="Produce">Produce</option>
              <option value="Seafood">Seafood</option>
              <option value="Meat">Meat</option>
              <option value="Dairy">Dairy</option>
              <option value="Pantry">Pantry</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm text-emerald-200/80 mb-2">Kitchen Station</label>
            <select
              value={formData.station}
              onChange={(e) => setFormData({ ...formData, station: e.target.value })}
              className="w-full bg-white/5 border border-emerald-500/30 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
            >
              <option value="Grill">Grill</option>
              <option value="Cold Prep">Cold Prep</option>
              <option value="Hot Line">Hot Line</option>
              <option value="Pastry">Pastry</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm text-emerald-200/80 mb-2">Date</label>
            <input
              required
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full bg-white/5 border border-emerald-500/30 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
            />
          </div>
          
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-sm text-emerald-200/80 mb-2">Quantity</label>
              <input
                required
                type="number"
                step="0.1"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="w-full bg-white/5 border border-emerald-500/30 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
                placeholder="0.0"
              />
            </div>
            <div className="w-24">
              <label className="block text-sm text-emerald-200/80 mb-2">Unit</label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="w-full bg-white/5 border border-emerald-500/30 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="kg">kg</option>
                <option value="L">L</option>
                <option value="units">units</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-emerald-200/80 mb-2">Cost ($)</label>
            <input
              required
              type="number"
              step="0.01"
              value={formData.cost}
              onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
              className="w-full bg-white/5 border border-emerald-500/30 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
              placeholder="0.00"
            />
          </div>
          
          <div>
            <label className="block text-sm text-emerald-200/80 mb-2">Current Par Level</label>
            <input
              type="number"
              step="0.1"
              value={formData.parLevel}
              onChange={(e) => setFormData({ ...formData, parLevel: e.target.value })}
              className="w-full bg-white/5 border border-emerald-500/30 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
              placeholder="0.0"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm text-emerald-200/80 mb-2">Photo Documentation</label>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-emerald-500/30 rounded-xl cursor-pointer hover:bg-white/10 transition-colors">
              <Camera className="w-5 h-5 text-emerald-400" />
              <span className="text-sm">Upload Photo</span>
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
            </label>
            {formData.photo && (
              <span className="text-sm text-emerald-400">{formData.photo.name}</span>
            )}
          </div>
        </div>
        
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="btn flex-1 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-black font-semibold py-3 rounded-xl shadow-lg shadow-emerald-500/25 transition-all"
          >
            Submit Waste Log
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-emerald-500/30 rounded-xl hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}