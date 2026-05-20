"use client"

import { useState } from "react"
import { 
  LayoutDashboard, 
  Bot, 
  ShieldCheck, 
  TrendingUp, 
  TrendingDown,
  Wallet,
  Users,
  AlertTriangle,
  ChevronLeft,
  Coffee,
  Utensils,
  Building2,
  Sparkles
} from "lucide-react"
import { cn } from "@/lib/utils"
import { UnifiedDashboard } from "@/components/dashboard/unified-dashboard"
import { AIAdvisor } from "@/components/dashboard/ai-advisor"
import { ConsentManager } from "@/components/dashboard/consent-manager"

type TabId = 'dashboard' | 'advisor' | 'consent'

interface NavItem {
  id: TabId
  label: string
  icon: React.ElementType
  description: string
}

const navItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'لوحة التحكم الموحدة',
    icon: LayoutDashboard,
    description: 'نظرة شاملة على الحسابات'
  },
  {
    id: 'advisor',
    label: 'المستشار الذكي سند',
    icon: Bot,
    description: 'نصائح مالية ذكية'
  },
  {
    id: 'consent',
    label: 'إدارة صلاحيات البنوك',
    icon: ShieldCheck,
    description: 'التحكم في الوصول'
  }
]

export default function FintechDashboard() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed right-0 top-0 h-full z-50 transition-all duration-300 ease-out",
          "bg-sidebar border-l border-sidebar-border",
          sidebarCollapsed ? "w-20" : "w-72"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-6 border-b border-sidebar-border">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center emerald-glow">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">سند</h1>
                <p className="text-xs text-muted-foreground">المركز المالي</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className={cn(
              "p-2 rounded-lg hover:bg-sidebar-accent transition-colors",
              sidebarCollapsed && "mx-auto"
            )}
          >
            <ChevronLeft className={cn(
              "w-5 h-5 text-muted-foreground transition-transform",
              sidebarCollapsed && "rotate-180"
            )} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200",
                  "group relative overflow-hidden",
                  isActive 
                    ? "bg-primary/15 text-primary border border-primary/30" 
                    : "hover:bg-sidebar-accent text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-l from-primary/5 to-transparent" />
                )}
                <Icon className={cn(
                  "w-5 h-5 shrink-0 relative z-10",
                  isActive && "text-primary"
                )} />
                {!sidebarCollapsed && (
                  <div className="text-right relative z-10">
                    <p className="font-medium text-sm">{item.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                  </div>
                )}
              </button>
            )
          })}
        </nav>

        {/* Bottom Stats */}
        {!sidebarCollapsed && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border">
            <div className="glass-card rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-primary pulse-live" />
                <span className="text-xs text-muted-foreground">متصل الآن</span>
              </div>
              <p className="text-xs text-muted-foreground">
                آخر تحديث: قبل ٣ دقائق
              </p>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300",
        sidebarCollapsed ? "mr-20" : "mr-72"
      )}>
        {activeTab === 'dashboard' && <UnifiedDashboard />}
        {activeTab === 'advisor' && <AIAdvisor />}
        {activeTab === 'consent' && <ConsentManager />}
      </main>
    </div>
  )
}
