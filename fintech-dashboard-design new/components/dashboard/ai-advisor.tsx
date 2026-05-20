"use client"

import { useState } from "react"
import { 
  Bot, 
  Send, 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  PiggyBank,
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  ArrowLeft,
  MessageSquare
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface Insight {
  id: string
  type: 'saving' | 'warning' | 'tip'
  title: string
  description: string
  impact: string
}

const initialInsights: Insight[] = [
  {
    id: '1',
    type: 'warning',
    title: 'تجاوز ميزانية المقاهي',
    description: 'تم صرف ١,٢٨٠ ر.س على بارنز كافيه هذا الشهر، وهو أعلى بـ ٤٠٪ من المعدل',
    impact: 'يمكن توفير ٥٠٠ ر.س شهرياً'
  },
  {
    id: '2',
    type: 'saving',
    title: 'فرصة ادخار مكتشفة',
    description: 'بناءً على نمط إنفاقك، يمكنك تحويل ٢,٠٠٠ ر.س تلقائياً للادخار',
    impact: 'ادخار ٢٤,٠٠٠ ر.س سنوياً'
  },
  {
    id: '3',
    type: 'tip',
    title: 'نصيحة ذكية',
    description: 'فاتورة الكهرباء القادمة متوقعة ٨٥٠ ر.س. تأكد من توفر الرصيد',
    impact: 'تجنب رسوم التأخير'
  }
]

const suggestedQuestions = [
  'كيف أقلل مصاريف التوصيل؟',
  'ما هو أفضل بنك للادخار؟',
  'كم صرفت على الطعام هذا الشهر؟',
  'أريد خطة ادخار للعطلة'
]

export function AIAdvisor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'مرحباً! أنا سند، مستشارك المالي الذكي. كيف يمكنني مساعدتك اليوم في إدارة أموال العائلة؟',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses: { [key: string]: string } = {
        'default': 'بناءً على تحليل بياناتك المالية، أقترح التركيز على تقليل مصاريف التوصيل والمقاهي. يمكنك توفير حوالي ١,٥٠٠ ر.س شهرياً من خلال إعداد الوجبات في المنزل وتقليل طلبات التوصيل.',
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responses['default'],
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleSuggestion = (question: string) => {
    setInput(question)
  }

  return (
    <div className="p-6 lg:p-8 h-screen flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center emerald-glow">
            <Bot className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">المستشار الذكي سند</h1>
            <p className="text-sm text-muted-foreground">مدعوم بالذكاء الاصطناعي</p>
          </div>
        </div>
        <div className="flex items-center gap-2 glass-card px-3 py-1.5 rounded-lg">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs text-muted-foreground">GPT-4 Turbo</span>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        {/* Chat Section */}
        <div className="lg:col-span-2 flex flex-col glass-card rounded-xl overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3",
                  message.role === 'user' && "flex-row-reverse"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                  message.role === 'assistant' 
                    ? "bg-primary/20" 
                    : "bg-secondary"
                )}>
                  {message.role === 'assistant' ? (
                    <Bot className="w-4 h-4 text-primary" />
                  ) : (
                    <MessageSquare className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                <div className={cn(
                  "max-w-[80%] rounded-xl px-4 py-3",
                  message.role === 'assistant'
                    ? "bg-secondary/50 text-foreground"
                    : "bg-primary text-primary-foreground"
                )}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p className="text-xs opacity-60 mt-2">
                    {message.timestamp.toLocaleTimeString('ar-SA', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-secondary/50 rounded-xl px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Suggestions */}
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestion(question)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="اكتب سؤالك هنا..."
                className="flex-1 bg-secondary/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Insights Panel */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-primary" />
            رؤى ذكية
          </h2>
          
          {initialInsights.map((insight) => {
            const icons = {
              warning: AlertCircle,
              saving: PiggyBank,
              tip: Lightbulb
            }
            const colors = {
              warning: 'text-destructive bg-destructive/20',
              saving: 'text-primary bg-primary/20',
              tip: 'text-chart-3 bg-chart-3/20'
            }
            const Icon = icons[insight.type]
            const colorClass = colors[insight.type]

            return (
              <div key={insight.id} className="glass-card rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0", colorClass)}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground text-sm">{insight.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {insight.description}
                    </p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-primary">
                      <TrendingUp className="w-3 h-3" />
                      <span>{insight.impact}</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
