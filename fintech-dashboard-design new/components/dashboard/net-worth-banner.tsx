"use client"

import { Building2, TrendingUp, Wallet } from "lucide-react"
import { cn } from "@/lib/utils"

interface Bank {
  id: string
  name: string
  color: string
  balance: number
}

interface NetWorthBannerProps {
  totalNetWorth: number
  banks: Bank[]
}

export function NetWorthBanner({ totalNetWorth, banks }: NetWorthBannerProps) {
  return (
    <div className="glass-card-emerald rounded-2xl p-6 lg:p-8 relative overflow-hidden gradient-border">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-2xl translate-x-1/3 translate-y-1/3" />
      
      <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Total Net Worth */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Wallet className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">إجمالي الثروة العائلية</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
                {totalNetWorth.toLocaleString('ar-SA')}
              </span>
              <span className="text-xl text-muted-foreground">ر.س</span>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center gap-1 text-primary text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>+٨.٥٪</span>
              </div>
              <span className="text-xs text-muted-foreground">مقارنة بالشهر الماضي</span>
            </div>
          </div>

          {/* Bank Breakdown */}
          <div className="flex flex-wrap gap-3">
            {banks.map((bank) => (
              <div 
                key={bank.id}
                className="glass-card rounded-xl px-4 py-3 min-w-[140px]"
                style={{ borderColor: `${bank.color}30` }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: bank.color }}
                  />
                  <span className="text-xs text-muted-foreground">{bank.name}</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  {bank.balance.toLocaleString('ar-SA')}
                  <span className="text-xs text-muted-foreground mr-1">ر.س</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Progress bars showing distribution */}
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
            <span>توزيع الأصول</span>
            <span>٣ بنوك متصلة</span>
          </div>
          <div className="flex h-2 rounded-full overflow-hidden bg-muted/30">
            {banks.map((bank, index) => {
              const percentage = (bank.balance / totalNetWorth) * 100
              return (
                <div
                  key={bank.id}
                  className="h-full transition-all duration-500"
                  style={{ 
                    width: `${percentage}%`,
                    backgroundColor: bank.color,
                    opacity: 0.8
                  }}
                />
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
