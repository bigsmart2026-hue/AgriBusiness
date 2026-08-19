import { create } from 'zustand'
import { Sprout, Fish, Pill, Syringe, Truck, Zap, Droplets, Users, Wrench, Hammer, Megaphone, ClipboardCheck } from 'lucide-react'
import { persist } from 'zustand/middleware'
import { useSalesStore } from './salesStore'

export const expenseCategories = [
  { value: 'animal-feed', label: 'Animal Feed', icon: Sprout, color: 'text-amber-600', bg: 'bg-amber-100' },
  { value: 'fish-feed', label: 'Fish Feed', icon: Fish, color: 'text-blue-600', bg: 'bg-blue-100' },
  { value: 'medication', label: 'Medication', icon: Pill, color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'vaccination', label: 'Vaccination', icon: Syringe, color: 'text-purple-600', bg: 'bg-purple-100' },
  { value: 'transportation', label: 'Transportation', icon: Truck, color: 'text-orange-600', bg: 'bg-orange-100' },
  { value: 'electricity', label: 'Electricity', icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-100' },
  { value: 'water', label: 'Water', icon: Droplets, color: 'text-cyan-600', bg: 'bg-cyan-100' },
  { value: 'salary', label: 'Staff Salary', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100' },
  { value: 'equipment', label: 'Equipment', icon: Wrench, color: 'text-slate-600', bg: 'bg-slate-100' },
  { value: 'maintenance', label: 'Maintenance', icon: Hammer, color: 'text-stone-600', bg: 'bg-stone-100' },
  { value: 'marketing', label: 'Marketing', icon: Megaphone, color: 'text-rose-600', bg: 'bg-rose-100' },
  { value: 'other', label: 'Other', icon: ClipboardCheck, color: 'text-gray-600', bg: 'bg-gray-100' },
]

export const paymentMethods = [
  { value: 'cash', label: 'Cash' },
  { value: 'transfer', label: 'Bank Transfer' },
  { value: 'pos', label: 'POS' },
  { value: 'ussd', label: 'USSD' },
  { value: 'cheque', label: 'Cheque' },
]

export const useExpenseStore = create(
  persist(
    (set, get) => ({
      expenses: [],

      addExpense: (data) => {
        const expense = {
          id: 'EXP-' + Date.now().toString(36).toUpperCase(),
          category: data.category,
          amount: Number(data.amount) || 0,
          description: data.description || '',
          date: data.date || new Date().toISOString().split('T')[0],
          paymentMethod: data.paymentMethod || 'cash',
          recordedBy: data.recordedBy || '',
          receiptUrl: data.receiptUrl || '',
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ expenses: [expense, ...state.expenses] }))
      },

      updateExpense: (id, updates) =>
        set((state) => ({
          expenses: state.expenses.map((e) => (e.id === id ? { ...e, ...updates } : e)),
        })),

      deleteExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        })),

      getStats: () => {
        const expenses = get().expenses
        const revenue = useSalesStore.getState().getDashboard().totalRevenue
        const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0)
        const netProfit = revenue - totalExpenses

        const now = new Date()
        const thisMonth = expenses.filter(
          (e) => new Date(e.date).getMonth() === now.getMonth() && new Date(e.date).getFullYear() === now.getFullYear()
        )
        const monthExpenses = thisMonth.reduce((s, e) => s + e.amount, 0)
        const monthRevenue = useSalesStore.getState().getDashboard().monthRevenue
        const monthProfit = monthRevenue - monthExpenses

        const categoryTotals = {}
        for (const e of expenses) {
          categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount
        }
        const sortedCats = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])

        return {
          totalExpenses,
          revenue,
          netProfit,
          monthExpenses,
          monthRevenue,
          monthProfit,
          expenseCount: expenses.length,
          topCategories: sortedCats,
          profitMargin: revenue > 0 ? Math.round((netProfit / revenue) * 100) : 0,
        }
      },
    }),
    { name: 'agri-expenses' }
  )
)
