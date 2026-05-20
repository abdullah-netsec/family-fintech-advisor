"use client"

import { TrendingUp, TrendingDown, ArrowUpLeft } from "lucide-react"
import { 
  Area, 
  AreaChart, 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip,
  CartesianGrid,
  Legend
} from "recharts"

interface MonthlyData {
  month: string
  income: number
  spending: number
}

interface SpendingChartProps {
  data: MonthlyData[]
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg p-3 border border-border">
        <p className="text-sm font-medium text-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div 
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-muted-foreground">
                {entry.dataKey === 'income' ? 'الدخل' : 'المصروفات'}
              </span>
            </div>
            <span className="font-medium text-foreground">
              {entry.value.toLocaleString('ar-SA')} ر.س
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export function SpendingChart({ data }: SpendingChartProps) {
  const totalIncome = data.reduce((sum, d) => sum + d.income, 0)
  const totalSpending = data.reduce((sum, d) => sum + d.spending, 0)
  const savings = totalIncome - totalSpending
  const savingsRate = ((savings / totalIncome) * 100).toFixed(1)

  return (
    <div className="glass-card rounded-xl p-6 h-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="font-semibold text-foreground text-lg">الدخل مقابل المصروفات</h3>
          <p className="text-sm text-muted-foreground">آخر ٦ أشهر</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">الدخل</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-chart-3" />
            <span className="text-xs text-muted-foreground">المصروفات</span>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="glass-card rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">إجمالي الدخل</p>
          <p className="text-lg font-bold text-foreground">
            {(totalIncome / 1000).toFixed(0)}K
          </p>
          <div className="flex items-center gap-1 text-xs text-primary">
            <TrendingUp className="w-3 h-3" />
            <span>+١٢٪</span>
          </div>
        </div>
        <div className="glass-card rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">إجمالي الصرف</p>
          <p className="text-lg font-bold text-foreground">
            {(totalSpending / 1000).toFixed(0)}K
          </p>
          <div className="flex items-center gap-1 text-xs text-destructive">
            <TrendingDown className="w-3 h-3" />
            <span>+٥٪</span>
          </div>
        </div>
        <div className="glass-card rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">معدل الادخار</p>
          <p className="text-lg font-bold text-primary">
            {savingsRate}٪
          </p>
          <div className="flex items-center gap-1 text-xs text-primary">
            <ArrowUpLeft className="w-3 h-3" />
            <span>ممتاز</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="spendingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="rgba(255,255,255,0.05)" 
              vertical={false}
            />
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 12 }}
              tickFormatter={(value) => `${value / 1000}K`}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#10B981"
              strokeWidth={2}
              fill="url(#incomeGradient)"
            />
            <Area
              type="monotone"
              dataKey="spending"
              stroke="#F59E0B"
              strokeWidth={2}
              fill="url(#spendingGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
