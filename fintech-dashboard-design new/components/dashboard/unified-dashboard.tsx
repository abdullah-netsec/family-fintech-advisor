"use client"

import { 
  TrendingUp, 
  TrendingDown, 
  Wallet,
  Users,
  AlertTriangle,
  Coffee,
  Utensils,
  Building2,
  ArrowUpLeft,
  ArrowDownRight,
  CreditCard,
  PiggyBank
} from "lucide-react"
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
  Line,
  LineChart
} from "recharts"
import { NetWorthBanner } from "./net-worth-banner"
import { FamilyMemberCard } from "./family-member-card"
import { WasteGauge } from "./waste-gauge"
import { SpendingChart } from "./spending-chart"

// Bank data
const banks = [
  { id: 'alinma', name: 'الإنماء', color: '#10B981', balance: 45230 },
  { id: 'rajhi', name: 'الراجحي', color: '#3B82F6', balance: 128500 },
  { id: 'snb', name: 'الأهلي', color: '#8B5CF6', balance: 89750 }
]

// Family members data
const familyMembers = [
  {
    id: 'father',
    name: 'الأب',
    nameEn: 'أحمد',
    avatar: '👨‍💼',
    balance: 156780,
    change: 12.5,
    isPositive: true,
    bankId: 'rajhi',
    spent: 8500,
    budget: 15000,
    recentTransactions: [
      { name: 'محطة وقود', amount: -250 },
      { name: 'راتب', amount: 28000 },
    ]
  },
  {
    id: 'mother',
    name: 'الأم',
    nameEn: 'نورة',
    avatar: '👩‍💼',
    balance: 67450,
    change: -3.2,
    isPositive: false,
    bankId: 'alinma',
    spent: 12300,
    budget: 12000,
    recentTransactions: [
      { name: 'بندة', amount: -890 },
      { name: 'تحويل', amount: 5000 },
    ]
  },
  {
    id: 'son',
    name: 'خالد',
    nameEn: 'الابن',
    avatar: '👨‍🎓',
    balance: 8920,
    change: 5.8,
    isPositive: true,
    bankId: 'snb',
    spent: 3200,
    budget: 4000,
    recentTransactions: [
      { name: 'جرير', amount: -320 },
      { name: 'مصروف', amount: 2000 },
    ]
  },
  {
    id: 'daughter',
    name: 'سارة',
    nameEn: 'البنت',
    avatar: '👩‍🎓',
    balance: 5320,
    change: -8.1,
    isPositive: false,
    bankId: 'alinma',
    spent: 2800,
    budget: 3000,
    recentTransactions: [
      { name: 'زارا', amount: -450 },
      { name: 'مصروف', amount: 1500 },
    ]
  }
]

// Waste categories
const wasteData = [
  { category: 'جاهز', icon: Utensils, amount: 3450, percentage: 45, color: '#EF4444' },
  { category: 'بارنز كافيه', icon: Coffee, amount: 1280, percentage: 28, color: '#F59E0B' },
  { category: 'توصيل', icon: Building2, amount: 890, percentage: 15, color: '#8B5CF6' },
  { category: 'اشتراكات', icon: CreditCard, amount: 650, percentage: 12, color: '#3B82F6' },
]

// Monthly spending data
const monthlyData = [
  { month: 'يناير', income: 45000, spending: 32000 },
  { month: 'فبراير', income: 45000, spending: 35000 },
  { month: 'مارس', income: 48000, spending: 31000 },
  { month: 'أبريل', income: 45000, spending: 38000 },
  { month: 'مايو', income: 52000, spending: 29000 },
  { month: 'يونيو', income: 45000, spending: 42000 },
]

export function UnifiedDashboard() {
  const totalNetWorth = banks.reduce((sum, bank) => sum + bank.balance, 0)
  const totalWaste = wasteData.reduce((sum, item) => sum + item.amount, 0)

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
            لوحة التحكم الموحدة
          </h1>
          <p className="text-muted-foreground mt-1">
            إدارة مالية العائلة من مكان واحد
          </p>
        </div>
        <div className="flex items-center gap-2 glass-card px-4 py-2 rounded-xl">
          <div className="w-2 h-2 rounded-full bg-primary pulse-live" />
          <span className="text-sm text-muted-foreground">بيانات حية</span>
        </div>
      </div>

      {/* Net Worth Banner */}
      <NetWorthBanner totalNetWorth={totalNetWorth} banks={banks} />

      {/* Family Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {familyMembers.map((member) => (
          <FamilyMemberCard 
            key={member.id} 
            member={member} 
            bank={banks.find(b => b.id === member.bankId)!}
          />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Chart - Takes 2 columns */}
        <div className="lg:col-span-2">
          <SpendingChart data={monthlyData} />
        </div>

        {/* Waste Gauge */}
        <WasteGauge wasteData={wasteData} totalWaste={totalWaste} />
      </div>
    </div>
  )
}
