"use client"

import { AlertTriangle, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface WasteItem {
  category: string
  icon: React.ElementType
  amount: number
  percentage: number
  color: string
}

interface WasteGaugeProps {
  wasteData: WasteItem[]
  totalWaste: number
}

export function WasteGauge({ wasteData, totalWaste }: WasteGaugeProps) {
  // Calculate gauge angle (max 270 degrees for visual effect)
  const maxWaste = 10000 // Expected max monthly waste
  const gaugePercentage = Math.min((totalWaste / maxWaste) * 100, 100)
  const gaugeAngle = (gaugePercentage / 100) * 270

  return (
    <div className="glass-card rounded-xl p-6 relative overflow-hidden">
      {/* Warning glow when high waste */}
      {gaugePercentage > 60 && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-destructive/10 rounded-full blur-3xl" />
      )}

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-destructive/20 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-destructive" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">مؤشر الهدر المالي</h3>
              <p className="text-xs text-muted-foreground">مصروفات غير ضرورية</p>
            </div>
          </div>
        </div>

        {/* Gauge Visual */}
        <div className="flex justify-center mb-6">
          <div className="relative w-48 h-24 overflow-hidden">
            {/* Background arc */}
            <div 
              className="absolute inset-0 rounded-t-full border-8 border-muted/30"
              style={{ borderBottom: 'none' }}
            />
            {/* Filled arc */}
            <div 
              className="absolute inset-0 rounded-t-full border-8 origin-bottom transition-all duration-1000"
              style={{ 
                borderColor: gaugePercentage > 70 ? '#EF4444' : gaugePercentage > 40 ? '#F59E0B' : '#10B981',
                borderBottom: 'none',
                clipPath: `polygon(0 100%, 0 0, ${50 + Math.sin(gaugeAngle * Math.PI / 180) * 50}% ${50 - Math.cos(gaugeAngle * Math.PI / 180) * 50}%, 50% 100%)`
              }}
            />
            {/* Center text */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
              <p className="text-3xl font-bold text-foreground">
                {totalWaste.toLocaleString('ar-SA')}
              </p>
              <p className="text-xs text-muted-foreground">ر.س هذا الشهر</p>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="space-y-3">
          {wasteData.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.category} className="flex items-center gap-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <Icon className="w-4 h-4" style={{ color: item.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-foreground">{item.category}</span>
                    <span className="text-sm font-medium text-foreground">
                      {item.amount.toLocaleString('ar-SA')} ر.س
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${item.percentage}%`,
                        backgroundColor: item.color
                      }}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Warning Message */}
        <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
          <div className="flex items-start gap-2">
            <TrendingDown className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground">
              <span className="text-destructive font-medium">تنبيه:</span> الإنفاق على التوصيل والمقاهي زاد بنسبة ٢٣٪ مقارنة بالشهر الماضي
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
