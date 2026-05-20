"use client"

import { useState } from "react"
import { 
  ShieldCheck, 
  Building2, 
  Check, 
  X, 
  Clock, 
  RefreshCw,
  ChevronDown,
  AlertTriangle,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Calendar,
  Settings2
} from "lucide-react"
import { cn } from "@/lib/utils"

interface BankConsent {
  id: string
  bankName: string
  bankNameEn: string
  color: string
  isConnected: boolean
  lastSync: string
  permissions: {
    id: string
    name: string
    description: string
    isEnabled: boolean
    isRequired: boolean
  }[]
  expiresAt: string
}

const bankConsents: BankConsent[] = [
  {
    id: 'alinma',
    bankName: 'بنك الإنماء',
    bankNameEn: 'Alinma Bank',
    color: '#10B981',
    isConnected: true,
    lastSync: 'قبل ٥ دقائق',
    expiresAt: '٢٠٢٥/٠٣/١٥',
    permissions: [
      { id: 'balance', name: 'الرصيد', description: 'عرض رصيد الحساب الجاري', isEnabled: true, isRequired: true },
      { id: 'transactions', name: 'العمليات', description: 'عرض سجل العمليات المالية', isEnabled: true, isRequired: false },
      { id: 'cards', name: 'البطاقات', description: 'عرض معلومات البطاقات', isEnabled: true, isRequired: false },
      { id: 'transfer', name: 'التحويل', description: 'إجراء تحويلات مالية', isEnabled: false, isRequired: false },
    ]
  },
  {
    id: 'rajhi',
    bankName: 'بنك الراجحي',
    bankNameEn: 'Al Rajhi Bank',
    color: '#3B82F6',
    isConnected: true,
    lastSync: 'قبل ١٢ دقيقة',
    expiresAt: '٢٠٢٥/٠٤/٢٠',
    permissions: [
      { id: 'balance', name: 'الرصيد', description: 'عرض رصيد الحساب الجاري', isEnabled: true, isRequired: true },
      { id: 'transactions', name: 'العمليات', description: 'عرض سجل العمليات المالية', isEnabled: true, isRequired: false },
      { id: 'cards', name: 'البطاقات', description: 'عرض معلومات البطاقات', isEnabled: false, isRequired: false },
      { id: 'transfer', name: 'التحويل', description: 'إجراء تحويلات مالية', isEnabled: false, isRequired: false },
    ]
  },
  {
    id: 'snb',
    bankName: 'البنك الأهلي',
    bankNameEn: 'SNB',
    color: '#8B5CF6',
    isConnected: true,
    lastSync: 'قبل ٣٠ دقيقة',
    expiresAt: '٢٠٢٥/٠٢/١٠',
    permissions: [
      { id: 'balance', name: 'الرصيد', description: 'عرض رصيد الحساب الجاري', isEnabled: true, isRequired: true },
      { id: 'transactions', name: 'العمليات', description: 'عرض سجل العمليات المالية', isEnabled: true, isRequired: false },
      { id: 'cards', name: 'البطاقات', description: 'عرض معلومات البطاقات', isEnabled: true, isRequired: false },
      { id: 'transfer', name: 'التحويل', description: 'إجراء تحويلات مالية', isEnabled: true, isRequired: false },
    ]
  }
]

export function ConsentManager() {
  const [consents, setConsents] = useState(bankConsents)
  const [expandedBank, setExpandedBank] = useState<string | null>('alinma')

  const togglePermission = (bankId: string, permissionId: string) => {
    setConsents(prev => prev.map(bank => {
      if (bank.id === bankId) {
        return {
          ...bank,
          permissions: bank.permissions.map(perm => {
            if (perm.id === permissionId && !perm.isRequired) {
              return { ...perm, isEnabled: !perm.isEnabled }
            }
            return perm
          })
        }
      }
      return bank
    }))
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center emerald-glow">
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">إدارة صلاحيات البنوك</h1>
            <p className="text-sm text-muted-foreground">تحكم في الوصول إلى بياناتك المصرفية</p>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="glass-card-emerald rounded-xl p-4 mb-6 flex items-start gap-3">
        <Lock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div>
          <p className="text-sm text-foreground font-medium">الخدمات المصرفية المفتوحة</p>
          <p className="text-xs text-muted-foreground mt-1">
            يتم تأمين بياناتك وفقاً لمعايير البنك المركزي السعودي (ساما). يمكنك التحكم الكامل في صلاحيات الوصول وإلغائها في أي وقت.
          </p>
        </div>
      </div>

      {/* Banks List */}
      <div className="space-y-4">
        {consents.map((bank) => {
          const isExpanded = expandedBank === bank.id
          const enabledCount = bank.permissions.filter(p => p.isEnabled).length

          return (
            <div 
              key={bank.id}
              className={cn(
                "glass-card rounded-xl overflow-hidden transition-all duration-300",
                isExpanded && "border-primary/30"
              )}
            >
              {/* Bank Header */}
              <button
                onClick={() => setExpandedBank(isExpanded ? null : bank.id)}
                className="w-full p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${bank.color}20` }}
                  >
                    <Building2 className="w-6 h-6" style={{ color: bank.color }} />
                  </div>
                  <div className="text-right">
                    <h3 className="font-semibold text-foreground">{bank.bankName}</h3>
                    <p className="text-xs text-muted-foreground">{bank.bankNameEn}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-left hidden sm:block">
                    <div className="flex items-center gap-2">
                      {bank.isConnected ? (
                        <>
                          <div className="w-2 h-2 rounded-full bg-primary pulse-live" />
                          <span className="text-xs text-primary">متصل</span>
                        </>
                      ) : (
                        <>
                          <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                          <span className="text-xs text-muted-foreground">غير متصل</span>
                        </>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {enabledCount} صلاحيات مفعلة
                    </p>
                  </div>
                  <ChevronDown className={cn(
                    "w-5 h-5 text-muted-foreground transition-transform",
                    isExpanded && "rotate-180"
                  )} />
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-border pt-4">
                  {/* Sync Info */}
                  <div className="flex flex-wrap items-center gap-4 mb-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <RefreshCw className="w-3 h-3" />
                      <span>آخر مزامنة: {bank.lastSync}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>ينتهي: {bank.expiresAt}</span>
                    </div>
                  </div>

                  {/* Permissions */}
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-foreground mb-3">الصلاحيات</p>
                    {bank.permissions.map((permission) => (
                      <div 
                        key={permission.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary/30"
                      >
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center",
                            permission.isEnabled ? "bg-primary/20" : "bg-muted/30"
                          )}>
                            {permission.isEnabled ? (
                              <Eye className="w-4 h-4 text-primary" />
                            ) : (
                              <EyeOff className="w-4 h-4 text-muted-foreground" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium text-foreground">
                                {permission.name}
                              </p>
                              {permission.isRequired && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/20 text-primary">
                                  مطلوب
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {permission.description}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => togglePermission(bank.id, permission.id)}
                          disabled={permission.isRequired}
                          className={cn(
                            "w-12 h-6 rounded-full transition-colors relative",
                            permission.isEnabled ? "bg-primary" : "bg-muted",
                            permission.isRequired && "opacity-50 cursor-not-allowed"
                          )}
                        >
                          <div className={cn(
                            "absolute top-1 w-4 h-4 rounded-full bg-white transition-all",
                            permission.isEnabled ? "right-1" : "left-1"
                          )} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-secondary/50 text-foreground text-sm hover:bg-secondary transition-colors">
                      <RefreshCw className="w-4 h-4" />
                      <span>تحديث البيانات</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-destructive/20 text-destructive text-sm hover:bg-destructive/30 transition-colors">
                      <X className="w-4 h-4" />
                      <span>إلغاء الربط</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Add New Bank */}
      <button className="w-full mt-6 p-4 rounded-xl border-2 border-dashed border-border hover:border-primary/50 transition-colors group">
        <div className="flex items-center justify-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
          <Building2 className="w-5 h-5" />
          <span className="text-sm font-medium">ربط بنك جديد</span>
        </div>
      </button>
    </div>
  )
}
