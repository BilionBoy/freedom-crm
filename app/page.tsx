"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  LayoutDashboard,
  Users,
  Building2,
  Settings,
  Bell,
  Search,
  Plus,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Send,
  X,
} from "lucide-react"

export default function CRMDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [showNewLeadModal, setShowNewLeadModal] = useState(false)
  const [showMessagesModal, setShowMessagesModal] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [selectedLead, setSelectedLead] = useState<string | null>(null)

  const metrics = [
    { label: "Leads Novos", value: "24", change: "+12%", icon: Users, color: "text-[#c01616]" },
    { label: "Visitas Agendadas", value: "8", change: "+5%", icon: Building2, color: "text-[#575757]" },
    { label: "Em Negociação", value: "12", change: "+8%", icon: TrendingUp, color: "text-[#c01616]" },
    { label: "Fechamentos", value: "3", change: "+2", icon: CheckCircle2, color: "text-[#575757]" },
  ]

  const recentLeads = [
    {
      id: "1",
      name: "Maria Silva",
      phone: "(11) 98765-4321",
      email: "maria.silva@email.com",
      interest: "Bella Verona - Tipo A",
      stage: "Novo Lead",
      time: "5 min atrás",
      priority: "high",
    },
    {
      id: "2",
      name: "João Santos",
      phone: "(11) 97654-3210",
      email: "joao.santos@email.com",
      interest: "Bella Verona - Tipo B",
      stage: "Visita Agendada",
      time: "1 hora atrás",
      priority: "medium",
    },
    {
      id: "3",
      name: "Ana Costa",
      phone: "(11) 96543-2109",
      email: "ana.costa@email.com",
      interest: "Bella Verona - Tipo C",
      stage: "Follow-up",
      time: "3 horas atrás",
      priority: "medium",
    },
    {
      id: "4",
      name: "Pedro Oliveira",
      phone: "(11) 95432-1098",
      email: "pedro.oliveira@email.com",
      interest: "Bella Verona - Tipo A",
      stage: "Documentação",
      time: "5 horas atrás",
      priority: "low",
    },
  ]

  const funnelStages = [
    { name: "Captação", count: 24, color: "bg-[#c01616]" },
    { name: "Qualificação", count: 18, color: "bg-[#d63939]" },
    { name: "Visita Agendada", count: 12, color: "bg-[#e05c5c]" },
    { name: "Visita Concluída", count: 8, color: "bg-[#ea7f7f]" },
    { name: "Negociação", count: 5, color: "bg-[#f4a2a2]" },
    { name: "Fechamento", count: 3, color: "bg-[#575757]" },
  ]

  const messages = [
    {
      id: "1",
      sender: "Maria Silva",
      text: "Olá! Gostaria de mais informações sobre o Bella Verona.",
      time: "10:30",
      isClient: true,
    },
    {
      id: "2",
      sender: "Você",
      text: "Olá Maria! Claro, terei prazer em ajudar. O Bella Verona possui apartamentos de 2 dormitórios com varanda.",
      time: "10:32",
      isClient: false,
    },
    { id: "3", sender: "Maria Silva", text: "Qual o valor e as formas de pagamento?", time: "10:35", isClient: true },
  ]

  const appointments = [
    {
      id: "1",
      client: "João Santos",
      property: "Bella Verona - Tipo B",
      date: "2024-01-15",
      time: "14:00",
      status: "Confirmado",
    },
    {
      id: "2",
      client: "Ana Costa",
      property: "Bella Verona - Tipo C",
      date: "2024-01-16",
      time: "10:00",
      status: "Pendente",
    },
  ]

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-[#e0e0e0] z-10">
        <div className="p-6 border-b border-[#e0e0e0]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#c01616] rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <div>
              <h1 className="font-bold text-lg text-[#000000]">Freedom</h1>
              <p className="text-xs text-[#575757]">CRM Imobiliário</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === "dashboard" ? "bg-[#c01616] text-white" : "text-[#575757] hover:bg-[#f5f5f5]"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab("leads")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === "leads" ? "bg-[#c01616] text-white" : "text-[#575757] hover:bg-[#f5f5f5]"
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="font-medium">Leads</span>
          </button>

          <button
            onClick={() => setActiveTab("messages")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === "messages" ? "bg-[#c01616] text-white" : "text-[#575757] hover:bg-[#f5f5f5]"
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            <span className="font-medium">Mensagens</span>
            <Badge className="ml-auto bg-[#c01616] text-white">3</Badge>
          </button>

          <button
            onClick={() => setActiveTab("appointments")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === "appointments" ? "bg-[#c01616] text-white" : "text-[#575757] hover:bg-[#f5f5f5]"
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span className="font-medium">Agendamentos</span>
          </button>

          <button
            onClick={() => setActiveTab("properties")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === "properties" ? "bg-[#c01616] text-white" : "text-[#575757] hover:bg-[#f5f5f5]"
            }`}
          >
            <Building2 className="w-5 h-5" />
            <span className="font-medium">Empreendimentos</span>
          </button>

          <button
            onClick={() => setActiveTab("settings")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === "settings" ? "bg-[#c01616] text-white" : "text-[#575757] hover:bg-[#f5f5f5]"
            }`}
          >
            <Settings className="w-5 h-5" />
            <span className="font-medium">Configurações</span>
          </button>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#e0e0e0]">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-[#c01616] text-white">JD</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-medium text-[#000000]">João Corretor</p>
              <p className="text-xs text-[#575757]">Corretor</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-[#000000] mb-1">
              {activeTab === "dashboard" && "Dashboard"}
              {activeTab === "leads" && "Leads"}
              {activeTab === "messages" && "Mensagens"}
              {activeTab === "appointments" && "Agendamentos"}
              {activeTab === "properties" && "Empreendimentos"}
              {activeTab === "settings" && "Configurações"}
            </h2>
            <p className="text-[#575757]">
              {activeTab === "dashboard" && "Bem-vindo de volta! Aqui está o resumo de hoje."}
              {activeTab === "leads" && "Gerencie todos os seus leads em um só lugar."}
              {activeTab === "messages" && "Converse com seus clientes via WhatsApp."}
              {activeTab === "appointments" && "Organize suas visitas e reuniões."}
              {activeTab === "properties" && "Gerencie os empreendimentos disponíveis."}
              {activeTab === "settings" && "Configure suas preferências do sistema."}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#575757]" />
              <input
                type="text"
                placeholder="Buscar..."
                className="pl-10 pr-4 py-2 border border-[#e0e0e0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c01616] w-64"
              />
            </div>
            <button className="relative p-2 hover:bg-white rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-[#575757]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#c01616] rounded-full"></span>
            </button>
            <Button onClick={() => setShowNewLeadModal(true)} className="bg-[#c01616] hover:bg-[#a01414] text-white">
              <Plus className="w-4 h-4 mr-2" />
              Novo Lead
            </Button>
          </div>
        </header>

        {activeTab === "dashboard" && (
          <>
            {/* Metrics Grid */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              {metrics.map((metric, index) => (
                <Card key={index} className="border-[#e0e0e0]">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-lg bg-[#f5f5f5] ${metric.color}`}>
                        <metric.icon className="w-6 h-6" />
                      </div>
                      <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">
                        {metric.change}
                      </Badge>
                    </div>
                    <p className="text-3xl font-bold text-[#000000] mb-1">{metric.value}</p>
                    <p className="text-sm text-[#575757]">{metric.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6">
              {/* Funil de Vendas */}
              <Card className="col-span-2 border-[#e0e0e0]">
                <CardHeader>
                  <CardTitle className="text-[#000000]">Funil de Vendas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {funnelStages.map((stage, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-[#000000]">{stage.name}</span>
                          <span className="text-[#575757]">{stage.count} leads</span>
                        </div>
                        <div className="h-3 bg-[#f5f5f5] rounded-full overflow-hidden">
                          <div
                            className={`h-full ${stage.color} transition-all duration-500`}
                            style={{ width: `${(stage.count / 24) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Ações Rápidas */}
              <Card className="border-[#e0e0e0]">
                <CardHeader>
                  <CardTitle className="text-[#000000]">Ações Rápidas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-[#e0e0e0] hover:bg-[#f5f5f5] bg-transparent"
                  >
                    <Phone className="w-4 h-4 mr-2 text-[#c01616]" />
                    Ligar para Lead
                  </Button>
                  <Button
                    onClick={() => setShowMessagesModal(true)}
                    variant="outline"
                    className="w-full justify-start border-[#e0e0e0] hover:bg-[#f5f5f5] bg-transparent"
                  >
                    <MessageSquare className="w-4 h-4 mr-2 text-[#c01616]" />
                    Enviar WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-[#e0e0e0] hover:bg-[#f5f5f5] bg-transparent"
                  >
                    <Mail className="w-4 h-4 mr-2 text-[#c01616]" />
                    Enviar E-mail
                  </Button>
                  <Button
                    onClick={() => setShowScheduleModal(true)}
                    variant="outline"
                    className="w-full justify-start border-[#e0e0e0] hover:bg-[#f5f5f5] bg-transparent"
                  >
                    <Building2 className="w-4 h-4 mr-2 text-[#c01616]" />
                    Agendar Visita
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Leads */}
            <Card className="mt-6 border-[#e0e0e0]">
              <CardHeader>
                <CardTitle className="text-[#000000]">Leads Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentLeads.map((lead, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border border-[#e0e0e0] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback className="bg-[#c01616] text-white">
                            {lead.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-[#000000]">{lead.name}</p>
                            {lead.priority === "high" && <AlertCircle className="w-4 h-4 text-[#c01616]" />}
                          </div>
                          <p className="text-sm text-[#575757]">{lead.phone}</p>
                          <p className="text-sm text-[#575757]">{lead.interest}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <Badge
                            variant="secondary"
                            className={`mb-2 ${
                              lead.stage === "Novo Lead" ? "bg-[#c01616] text-white" : "bg-[#f5f5f5] text-[#575757]"
                            }`}
                          >
                            {lead.stage}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-[#575757]">
                            <Clock className="w-3 h-3" />
                            {lead.time}
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" className="hover:bg-white">
                            <Phone className="w-4 h-4 text-[#c01616]" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="hover:bg-white"
                            onClick={() => {
                              setSelectedLead(lead.name)
                              setShowMessagesModal(true)
                            }}
                          >
                            <MessageSquare className="w-4 h-4 text-[#c01616]" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === "messages" && (
          <div className="grid grid-cols-3 gap-6">
            {/* Conversations List */}
            <Card className="border-[#e0e0e0]">
              <CardHeader>
                <CardTitle className="text-[#000000]">Conversas</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-[#e0e0e0]">
                  {recentLeads.slice(0, 3).map((lead) => (
                    <button
                      key={lead.id}
                      onClick={() => setSelectedLead(lead.name)}
                      className={`w-full p-4 text-left hover:bg-[#f5f5f5] transition-colors ${
                        selectedLead === lead.name ? "bg-[#f5f5f5]" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-[#c01616] text-white">
                            {lead.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[#000000] truncate">{lead.name}</p>
                          <p className="text-sm text-[#575757] truncate">Última mensagem...</p>
                        </div>
                        <Badge className="bg-[#c01616] text-white">1</Badge>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Chat Area */}
            <Card className="col-span-2 border-[#e0e0e0]">
              <CardHeader className="border-b border-[#e0e0e0]">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-[#c01616] text-white">MS</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-[#000000]">{selectedLead || "Maria Silva"}</CardTitle>
                    <p className="text-sm text-[#575757]">Online</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6 h-96 overflow-y-auto">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isClient ? "justify-start" : "justify-end"}`}>
                      <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                          msg.isClient ? "bg-[#f5f5f5] text-[#000000]" : "bg-[#c01616] text-white"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p className={`text-xs mt-1 ${msg.isClient ? "text-[#575757]" : "text-white/70"}`}>
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Input placeholder="Digite sua mensagem..." className="flex-1" />
                  <Button className="bg-[#c01616] hover:bg-[#a01414] text-white">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "appointments" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <Button className="bg-[#c01616] hover:bg-[#a01414] text-white">Hoje</Button>
                <Button variant="outline" className="border-[#e0e0e0] bg-transparent">
                  Esta Semana
                </Button>
                <Button variant="outline" className="border-[#e0e0e0] bg-transparent">
                  Este Mês
                </Button>
              </div>
              <Button onClick={() => setShowScheduleModal(true)} className="bg-[#c01616] hover:bg-[#a01414] text-white">
                <Plus className="w-4 h-4 mr-2" />
                Novo Agendamento
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {appointments.map((apt) => (
                <Card key={apt.id} className="border-[#e0e0e0]">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-lg bg-[#f5f5f5]">
                          <Calendar className="w-6 h-6 text-[#c01616]" />
                        </div>
                        <div>
                          <p className="font-medium text-[#000000]">{apt.client}</p>
                          <p className="text-sm text-[#575757]">{apt.property}</p>
                        </div>
                      </div>
                      <Badge
                        className={
                          apt.status === "Confirmado"
                            ? "bg-green-50 text-green-700 border-green-200"
                            : "bg-yellow-50 text-yellow-700 border-yellow-200"
                        }
                      >
                        {apt.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-[#575757]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(apt.date).toLocaleDateString("pt-BR")}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {apt.time}
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline" className="flex-1 border-[#e0e0e0] bg-transparent">
                        Reagendar
                      </Button>
                      <Button size="sm" className="flex-1 bg-[#c01616] hover:bg-[#a01414] text-white">
                        Confirmar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>

      {showNewLeadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl border-[#e0e0e0] max-h-[90vh] overflow-y-auto">
            <CardHeader className="border-b border-[#e0e0e0]">
              <div className="flex items-center justify-between">
                <CardTitle className="text-[#000000]">Cadastrar Novo Lead</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowNewLeadModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo *</Label>
                    <Input id="name" placeholder="Ex: Maria Silva" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone *</Label>
                    <Input id="phone" placeholder="(11) 98765-4321" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" placeholder="maria.silva@email.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interest">Interesse</Label>
                  <select
                    id="interest"
                    className="w-full px-3 py-2 border border-[#e0e0e0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c01616]"
                  >
                    <option>Selecione um empreendimento</option>
                    <option>Bella Verona - Tipo A</option>
                    <option>Bella Verona - Tipo B</option>
                    <option>Bella Verona - Tipo C</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="source">Origem do Lead</Label>
                  <select
                    id="source"
                    className="w-full px-3 py-2 border border-[#e0e0e0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c01616]"
                  >
                    <option>Selecione a origem</option>
                    <option>WhatsApp</option>
                    <option>Instagram</option>
                    <option>Facebook</option>
                    <option>Site</option>
                    <option>Indicação</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Observações</Label>
                  <Textarea id="notes" placeholder="Adicione informações relevantes sobre o lead..." rows={4} />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 border-[#e0e0e0] bg-transparent"
                    onClick={() => setShowNewLeadModal(false)}
                  >
                    Cancelar
                  </Button>
                  <Button type="submit" className="flex-1 bg-[#c01616] hover:bg-[#a01414] text-white">
                    Cadastrar Lead
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl border-[#e0e0e0]">
            <CardHeader className="border-b border-[#e0e0e0]">
              <div className="flex items-center justify-between">
                <CardTitle className="text-[#000000]">Agendar Visita</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowScheduleModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="client">Cliente *</Label>
                  <select
                    id="client"
                    className="w-full px-3 py-2 border border-[#e0e0e0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c01616]"
                  >
                    <option>Selecione um lead</option>
                    {recentLeads.map((lead) => (
                      <option key={lead.id}>{lead.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="property">Empreendimento *</Label>
                  <select
                    id="property"
                    className="w-full px-3 py-2 border border-[#e0e0e0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c01616]"
                  >
                    <option>Selecione um empreendimento</option>
                    <option>Bella Verona - Tipo A</option>
                    <option>Bella Verona - Tipo B</option>
                    <option>Bella Verona - Tipo C</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Data *</Label>
                    <Input id="date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Horário *</Label>
                    <Input id="time" type="time" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Observações</Label>
                  <Textarea id="notes" placeholder="Adicione detalhes sobre a visita..." rows={3} />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 border-[#e0e0e0] bg-transparent"
                    onClick={() => setShowScheduleModal(false)}
                  >
                    Cancelar
                  </Button>
                  <Button type="submit" className="flex-1 bg-[#c01616] hover:bg-[#a01414] text-white">
                    Agendar Visita
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
