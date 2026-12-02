# TECHNICAL SPEC & PLAN - FORTPARK SAAS

## 1. RESUMO DO NEGÓCIO
- **Público:** Estacionamentos de rua, shoppings e condomínios.
- **Monetização:** SaaS mensal. Implementação zero-friction (fácil).
- **Diferencial:** Entrada por voz (IA) e gerenciamento total centralizado.

## 2. GAP ANALYSIS (AUDITORIA)
- **Backend:** Hooks de tenant corrigidos, mas falta integração real de OCR/Voz no servidor (atualmente apenas client-side).
- **Frontend:** Tela branca resolvida, mas UI precisa de polimento para 'gerenciamento total'.
- **Banco:** Migrations multi-tenant aplicadas, mas faltam tabelas específicas para logs de voz e histórico de OCR.

## 3. ROADMAP DE EXECUÇÃO (1 MÊS)

### Fase 1: Core Multi-Tenant & Auth (Semana 1)
- [ ] Consolidar RLS no Supabase para isolamento total de dados.
- [ ] Criar dashboard de 'Super Admin' para gestão de tenants.
- [ ] Refinar fluxo de onboarding (criação de estacionamento).

### Fase 2: IA de Voz & OCR (Semana 2)
- [ ] Integrar API de Speech-to-Text mais robusta (ex: Whisper via Edge Function).
- [ ] Melhorar hook useVoicePlate para feedback visual em tempo real.
- [ ] Implementar fallback manual inteligente (sugestão de placas baseadas em histórico).

### Fase 3: Gerenciamento Total & UX (Semana 3)
- [ ] Dashboard financeiro detalhado (entradas/saídas por período).
- [ ] Gestão de mensalistas e convênios.
- [ ] Otimização de performance do DashboardPanel.

### Fase 4: Lançamento & Testes (Semana 4)
- [ ] Testes E2E com Playwright (fluxo entrada -> saída -> pagamento).
- [ ] Deploy final na Vercel com variáveis de produção.
- [ ] Documentação de uso para o cliente final.

## 4. ARQUITETURA TÉCNICA
- **Frontend:** React + Vite + Tailwind + shadcn/ui.
- **Backend:** Supabase (PostgreSQL + Auth + Edge Functions para IA).
- **Infra:** Vercel (Deploy contínuo).