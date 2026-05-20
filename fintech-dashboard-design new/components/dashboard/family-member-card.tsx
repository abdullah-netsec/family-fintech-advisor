"use client"

import { TrendingUp, TrendingDown, ArrowUpLeft, ArrowDownRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Bank {
  id: string
  name: string
  color: string
  balance: number
}

interface FamilyMember {
  id: string
  name: string
  nameEn: string
  avatar: string
  balance: number
  change: number
  isPositive: boolean
  bankId: string
  spent: number
  budget: number
  recentTransactions: { name: string; amount: number }[]
}

interface FamilyMemberCardProps {
  member: FamilyMember
  bank: Bank
}

export function FamilyMemberCard({ member, bank }: FamilyMemberCardProps) {
  const spendPercentage = Math.min((member.spent / member.budget) * 100, 100)
  const isOverBudget = member.spent > member.budget

  return (
    <div className="glass-card rounded-xl p-5 hover:border-primary/30 transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{member.avatar}</div>
          <div>
            <h3 className="font-semibold text-foreground">{member.name}</h3>
            <p className="text-xs text-muted-foreground">{member.nameEn}</p>
          </div>
        </div>
        <div 
          className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs"
          style={{ 
            backgroundColor: `${bank.color}20`,
            color: bank.color
          }}
        >
          <div 
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: bank.color }}
          />
          <span>{bank.name}</span>
        </div>
      </div>

      {/* Balance */}
      <div className="mb-4">
        <p className="text-xs text-muted-foreground mb-1">الرصيد الحالي</p>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-foreground">
            {member.balance.toLocaleString('ar-SA')}
          </span>
          <span className="text-sm text-muted-foreground">ر.س</span>
        </div>
        <div className={cn(
          "flex items-center gap-1 text-sm mt-1",
          member.isPositive ? "text-primary" : "text-destructive"
        )}>
          {member.isPositive ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{member.isPositive ? '+' : ''}{member.change}٪</span>
        </div>
      </div>

      {/* Spend Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-muted-foreground">الإنفاق الشهري</span>
          <span className={cn(
            isOverBudget ? "text-destructive" : "text-muted-foreground"
          )}>
            {member.spent.toLocaleString('ar-SA')} / {member.budget.toLocaleString('ar-SA')}
          </span>
        </div>
        <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full transition-all duration-500",
              isOverBudget ? "bg-destructive" : "bg-primary"
            )}
            style={{ width: `${spendPercentage}%` }}
          />
        </div>
        {isOverBudget && (
          <p className="text-xs text-destructive mt-1 flex items-center gap-1">
            <span>⚠️</span>
            تجاوز الميزانية بـ {(member.spent - member.budget).toLocaleString('ar-SA')} ر.س
          </p>
        )}
      </div>

      {/* Recent Transactions */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground">آخر العمليات</p>
        {member.recentTransactions.map((tx, i) => (
          <div key={i} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              {tx.amount > 0 ? (
                <ArrowDownRight className="w-3 h-3 text-primary" />
              ) : (
                <ArrowUpLeft className="w-3 h-3 text-destructive" />
              )}
              <span className="text-muted-foreground">{tx.name}</span>
            </div>
            <span className={cn(
              "font-medium",
              tx.amount > 0 ? "text-primary" : "text-foreground"
            )}>
              {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('ar-SA')}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
