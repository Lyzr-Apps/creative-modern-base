'use client'

import { useState, useEffect } from 'react'
import { Settings, ChevronLeft, ChevronRight, Loader2, AlertCircle, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogHeader } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

interface Competitor {
  competitor_name: string
  investment_direction: string
  key_insight: string
  threat_level: 'high' | 'medium' | 'low'
  confidence: number
  supporting_signals: string[]
  what_to_watch: string
}

interface MarketTheme {
  theme: string
  insight: string
  competitors_involved: string[]
}

interface StrategicRecommendation {
  recommendation: string
  rationale: string
  urgency: 'high' | 'medium' | 'low'
}

interface IntelligenceBrief {
  report_title: string
  report_date: string
  executive_summary: string
  competitors_analyzed: number
  competitor_briefs: Competitor[]
  market_themes: MarketTheme[]
  strategic_recommendations: StrategicRecommendation[]
  next_report_date: string
}

const SAMPLE_BRIEF: IntelligenceBrief = {
  report_title: 'Competitive Intelligence Brief',
  report_date: new Date().toISOString().split('T')[0],
  executive_summary:
    'The competitive landscape is shifting toward AI-driven automation and expanded cloud infrastructure. All five competitors are aggressively investing in enterprise AI capabilities while consolidating their cloud platform offerings. Market consolidation through acquisitions signals a race for comprehensive platform dominance in the next 12 months.',
  competitors_analyzed: 5,
  competitor_briefs: [
    {
      competitor_name: 'Salesforce',
      investment_direction:
        'Heavy investment in AI agents and enterprise automation through Einstein suite expansion and acquisition of Hashicorp for infrastructure automation.',
      key_insight: 'Building an end-to-end AI-powered enterprise platform with deeper infrastructure control.',
      threat_level: 'high',
      confidence: 0.92,
      supporting_signals: [
        'Hashicorp acquisition for infrastructure as code',
        'Einstein AI agent announcements at Dreamforce',
        'Expansion of flow automation capabilities'
      ],
      what_to_watch: 'Upcoming product releases integrating Hashicorp technology with CRM platform'
    },
    {
      competitor_name: 'HubSpot',
      investment_direction:
        'Doubling down on AI content generation and mid-market automation. Recent Series E funding signals expansion into SMB market with affordable AI features.',
      key_insight: 'Positioning as the accessible AI alternative for growing companies without enterprise budgets.',
      threat_level: 'medium',
      confidence: 0.88,
      supporting_signals: ['AI content assistant launches', 'Expanded integrations marketplace', 'SMB-focused pricing tiers'],
      what_to_watch: 'HubSpot marketplace expansion and AI features bundling into core product'
    },
    {
      competitor_name: 'Microsoft',
      investment_direction:
        'Vertical integration of Copilot AI across all enterprise products. Massive investment in Azure AI infrastructure and OpenAI partnership deepening.',
      key_insight: 'Building AI as foundational layer across entire enterprise software suite.',
      threat_level: 'high',
      confidence: 0.95,
      supporting_signals: [
        'Copilot expansion to Dynamics 365',
        'Azure OpenAI service regional expansions',
        'Teams meeting intelligence features'
      ],
      what_to_watch: 'Copilot pricing model and industry-specific AI agents for Dynamics'
    },
    {
      competitor_name: 'Oracle',
      investment_direction:
        'Modernizing legacy enterprise applications with cloud-native architecture and embedded AI analytics. Strategic investments in autonomous database capabilities.',
      key_insight: 'Transforming from legacy vendor to cloud-first AI-enabled platform.',
      threat_level: 'medium',
      confidence: 0.85,
      supporting_signals: ['Autonomous Database AI features', 'Cloud Infrastructure expansion', 'Analytics Cloud enhancements'],
      what_to_watch: 'Migration of existing customers from on-premise to cloud AI-enabled versions'
    },
    {
      competitor_name: 'SAP',
      investment_direction:
        'AI-powered business process optimization through Joule copilot and expanded cloud ERP adoption. Focus on industry-vertical solutions.',
      key_insight: 'Leveraging AI to make complex enterprise processes more accessible to mid-market.',
      threat_level: 'medium',
      confidence: 0.83,
      supporting_signals: ['Joule copilot across S/4HANA', 'Cloud ERP customer wins', 'Industry cloud solutions'],
      what_to_watch: 'Joule functionality expanding to procurement and supply chain modules'
    }
  ],
  market_themes: [
    {
      theme: 'AI-First Enterprise Platform Race',
      insight: 'All competitors are embedding AI as core platform functionality, not add-ons. This signals a permanent shift in product strategy.',
      competitors_involved: ['Salesforce', 'Microsoft', 'Oracle', 'SAP', 'HubSpot']
    },
    {
      theme: 'Infrastructure Consolidation',
      insight: 'Major acquisitions of infrastructure/automation tools suggest competitors want to own the full stack, reducing dependency on third-party tools.',
      competitors_involved: ['Salesforce', 'Microsoft']
    },
    {
      theme: 'Vertical Market Expansion',
      insight: 'Shift from horizontal platforms to industry-specific solutions. Each vendor launching specialized offerings for healthcare, finance, manufacturing.',
      competitors_involved: ['SAP', 'Oracle']
    }
  ],
  strategic_recommendations: [
    {
      recommendation: 'Accelerate AI integration in your core product roadmap to maintain competitive parity in next 12 months.',
      rationale:
        'Every major competitor now has enterprise AI agents or copilots. Delaying AI adoption will make your product appear outdated.',
      urgency: 'high'
    },
    {
      recommendation:
        'Evaluate strategic partnerships or acquisitions to own critical infrastructure layers rather than relying on third-party integrations.',
      rationale: 'Salesforce and Microsoft are acquiring their dependencies. This vertical integration reduces switching costs for customers.',
      urgency: 'high'
    },
    {
      recommendation: 'Develop vertical-specific solutions for 1-2 high-revenue industries to defend against competitor encroachment.',
      rationale:
        'Horizontal platforms are losing share to specialized solutions. Vertical focus creates defensibility and premium pricing.',
      urgency: 'medium'
    }
  ],
  next_report_date: new Date(Date.now() + 86400000).toISOString().split('T')[0]
}

const SAMPLE_PAST_BRIEFS: { [key: string]: IntelligenceBrief } = {
  '2024-12-09': {
    report_title: 'Competitive Intelligence Brief',
    report_date: '2024-12-09',
    executive_summary:
      'Previous report: competitors consolidating cloud offerings and beginning AI integration rollouts. Market showing early signs of platform consolidation.',
    competitors_analyzed: 5,
    competitor_briefs: SAMPLE_BRIEF.competitor_briefs.map((c) => ({
      ...c,
      confidence: c.confidence - 0.05,
      investment_direction: c.investment_direction.substring(0, 80) + '...'
    })),
    market_themes: SAMPLE_BRIEF.market_themes,
    strategic_recommendations: SAMPLE_BRIEF.strategic_recommendations,
    next_report_date: '2024-12-10'
  },
  '2024-12-08': {
    report_title: 'Competitive Intelligence Brief',
    report_date: '2024-12-08',
    executive_summary:
      'Earlier snapshot showing emerging AI trends and initial investment signals from major competitors.',
    competitors_analyzed: 5,
    competitor_briefs: SAMPLE_BRIEF.competitor_briefs.map((c) => ({
      ...c,
      confidence: c.confidence - 0.1,
      investment_direction: c.investment_direction.substring(0, 60) + '...'
    })),
    market_themes: SAMPLE_BRIEF.market_themes,
    strategic_recommendations: SAMPLE_BRIEF.strategic_recommendations,
    next_report_date: '2024-12-09'
  }
}

const DEFAULT_COMPETITORS = [
  'Salesforce',
  'HubSpot',
  'Microsoft',
  'Oracle',
  'SAP'
]

export default function HomePage() {
  const [showSettings, setShowSettings] = useState(false)
  const [competitors, setCompetitors] = useState<string[]>(DEFAULT_COMPETITORS)
  const [industry, setIndustry] = useState('Enterprise CRM and Sales Automation')
  const [currentBrief, setCurrentBrief] = useState<IntelligenceBrief>(SAMPLE_BRIEF)
  const [selectedDate, setSelectedDate] = useState(SAMPLE_BRIEF.report_date)
  const [loading, setLoading] = useState(false)
  const [expandedCompetitor, setExpandedCompetitor] = useState<string | null>(null)
  const [unsavedCompetitors, setUnsavedCompetitors] = useState<string[]>(DEFAULT_COMPETITORS)
  const [unsavedIndustry, setUnsavedIndustry] = useState('Enterprise CRM and Sales Automation')

  const getThreatColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'bg-red-900/20 border-red-700/50'
      case 'medium':
        return 'bg-yellow-900/20 border-yellow-700/50'
      case 'low':
        return 'bg-green-900/20 border-green-700/50'
      default:
        return 'bg-gray-900/20 border-gray-700/50'
    }
  }

  const getThreatTextColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'text-red-300'
      case 'medium':
        return 'text-yellow-300'
      case 'low':
        return 'text-green-300'
      default:
        return 'text-gray-300'
    }
  }

  const handleGenerateReport = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Generate a competitive intelligence report for these competitors: ${competitors.join(', ')}. Industry context: ${industry}. Date: ${new Date().toISOString().split('T')[0]}`,
          agent_id: '6939b7688188764231c37050'
        })
      })

      const data = await response.json()

      if (data.success && data.response) {
        const briefData = typeof data.response === 'string' ? JSON.parse(data.response) : data.response
        if (briefData.result) {
          const newBrief: IntelligenceBrief = {
            report_title: briefData.result.report_title || 'Competitive Intelligence Brief',
            report_date: briefData.result.report_date || new Date().toISOString().split('T')[0],
            executive_summary: briefData.result.executive_summary || SAMPLE_BRIEF.executive_summary,
            competitors_analyzed: briefData.result.competitors_analyzed || 5,
            competitor_briefs: briefData.result.competitor_briefs || SAMPLE_BRIEF.competitor_briefs,
            market_themes: briefData.result.market_themes || SAMPLE_BRIEF.market_themes,
            strategic_recommendations:
              briefData.result.strategic_recommendations || SAMPLE_BRIEF.strategic_recommendations,
            next_report_date: briefData.result.next_report_date || SAMPLE_BRIEF.next_report_date
          }
          setCurrentBrief(newBrief)
          setSelectedDate(newBrief.report_date)
        }
      }
    } catch (error) {
      console.error('Error generating report:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveSettings = () => {
    setCompetitors(unsavedCompetitors.filter((c) => c.trim()))
    setIndustry(unsavedIndustry)
    setShowSettings(false)
  }

  const goToPreviousDate = () => {
    const currentDate = new Date(selectedDate)
    currentDate.setDate(currentDate.getDate() - 1)
    const newDate = currentDate.toISOString().split('T')[0]
    setSelectedDate(newDate)
    const brief = SAMPLE_PAST_BRIEFS[newDate] || SAMPLE_BRIEF
    setCurrentBrief(brief)
  }

  const goToNextDate = () => {
    const currentDate = new Date(selectedDate)
    currentDate.setDate(currentDate.getDate() + 1)
    const newDate = currentDate.toISOString().split('T')[0]
    setSelectedDate(newDate)
    const brief = SAMPLE_PAST_BRIEFS[newDate] || SAMPLE_BRIEF
    setCurrentBrief(brief)
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#1a1f36' }}>
      {/* Header */}
      <header className="border-b border-slate-700 py-4 px-6 flex justify-between items-center sticky top-0 bg-slate-900/95 backdrop-blur">
        <div>
          <h1 className="text-2xl font-bold text-white">Competitive Intelligence</h1>
          <p className="text-sm text-slate-400">Strategic market insights for executive decisions</p>
        </div>
        <button
          onClick={() => {
            setUnsavedCompetitors(competitors)
            setUnsavedIndustry(industry)
            setShowSettings(true)
          }}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Settings"
        >
          <Settings className="w-6 h-6 text-slate-300" />
        </button>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-8 px-6">
        {/* Date Navigation */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={goToPreviousDate}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
            title="Previous day"
          >
            <ChevronLeft className="w-5 h-5 text-slate-400" />
          </button>
          <div className="text-center">
            <p className="text-sm text-slate-400">Report Date</p>
            <p className="text-lg font-semibold text-white">{selectedDate}</p>
          </div>
          <button
            onClick={goToNextDate}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
            title="Next day"
          >
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Generate Report Button */}
        <div className="mb-8">
          <Button
            onClick={handleGenerateReport}
            disabled={loading}
            className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-2 h-auto"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing competitors...
              </>
            ) : (
              <>
                <TrendingUp className="w-4 h-4 mr-2" />
                Generate Report
              </>
            )}
          </Button>
        </div>

        {/* Executive Summary */}
        <Card className="mb-8 border-yellow-700/30 bg-yellow-950/10">
          <CardHeader>
            <CardTitle className="text-yellow-300">Executive Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-200 leading-relaxed">{currentBrief.executive_summary}</p>
          </CardContent>
        </Card>

        {/* Competitor Briefs */}
        <div className="space-y-4 mb-8">
          <h2 className="text-xl font-bold text-white">Competitor Insights</h2>
          {currentBrief.competitor_briefs.map((competitor) => (
            <Card
              key={competitor.competitor_name}
              className={`border cursor-pointer transition-all hover:border-yellow-700/50 ${getThreatColor(competitor.threat_level)}`}
              onClick={() =>
                setExpandedCompetitor(
                  expandedCompetitor === competitor.competitor_name ? null : competitor.competitor_name
                )
              }
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-white text-lg">{competitor.competitor_name}</CardTitle>
                    <p className="text-sm text-slate-300 mt-2">{competitor.investment_direction}</p>
                  </div>
                  <div className="ml-4 text-right">
                    <div className={`text-xs font-semibold mb-1 ${getThreatTextColor(competitor.threat_level)}`}>
                      {competitor.threat_level.toUpperCase()}
                    </div>
                    <div className="text-xs text-slate-400">
                      Confidence: {Math.round(competitor.confidence * 100)}%
                    </div>
                  </div>
                </div>
              </CardHeader>

              {expandedCompetitor === competitor.competitor_name && (
                <CardContent className="border-t border-slate-700/50 pt-4 space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-yellow-300 mb-2">Key Insight</p>
                    <p className="text-slate-300">{competitor.key_insight}</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-yellow-300 mb-2">Supporting Signals</p>
                    <ul className="space-y-1">
                      {competitor.supporting_signals.map((signal, idx) => (
                        <li key={idx} className="text-slate-300 text-sm flex items-start">
                          <span className="text-yellow-600 mr-2">•</span>
                          <span>{signal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-yellow-300 mb-2">What to Watch</p>
                    <p className="text-slate-300 text-sm">{competitor.what_to_watch}</p>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Market Themes */}
        <div className="space-y-4 mb-8">
          <h2 className="text-xl font-bold text-white">Market Themes</h2>
          {currentBrief.market_themes.map((theme, idx) => (
            <Card key={idx} className="border-slate-700 bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-yellow-300 text-base">{theme.theme}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-slate-300">{theme.insight}</p>
                <div className="flex flex-wrap gap-2">
                  {theme.competitors_involved.map((comp) => (
                    <span
                      key={comp}
                      className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded border border-slate-700"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Strategic Recommendations */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Strategic Recommendations</h2>
          {currentBrief.strategic_recommendations.map((rec, idx) => (
            <Card
              key={idx}
              className={`border ${
                rec.urgency === 'high'
                  ? 'border-red-700/30 bg-red-950/10'
                  : rec.urgency === 'medium'
                    ? 'border-yellow-700/30 bg-yellow-950/10'
                    : 'border-green-700/30 bg-green-950/10'
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-white text-base">{rec.recommendation}</CardTitle>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      rec.urgency === 'high'
                        ? 'bg-red-900/30 text-red-300'
                        : rec.urgency === 'medium'
                          ? 'bg-yellow-900/30 text-yellow-300'
                          : 'bg-green-900/30 text-green-300'
                    }`}
                  >
                    {rec.urgency.toUpperCase()}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">{rec.rationale}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center text-slate-500 text-sm">
          <p>Next report scheduled for {currentBrief.next_report_date}</p>
        </div>
      </main>

      {/* Settings Modal */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="bg-slate-900 border-slate-700 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">Configure Competitors</DialogTitle>
            <DialogDescription className="text-slate-400">
              Enter up to 5 competitor companies you want to track
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {[0, 1, 2, 3, 4].map((idx) => (
              <div key={idx}>
                <Label className="text-slate-300 text-sm">Competitor {idx + 1}</Label>
                <Input
                  value={unsavedCompetitors[idx] || ''}
                  onChange={(e) => {
                    const newCompetitors = [...unsavedCompetitors]
                    newCompetitors[idx] = e.target.value
                    setUnsavedCompetitors(newCompetitors)
                  }}
                  placeholder="Enter company name"
                  className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 mt-1"
                />
              </div>
            ))}

            <div>
              <Label className="text-slate-300 text-sm">Industry Context (Optional)</Label>
              <Textarea
                value={unsavedIndustry}
                onChange={(e) => setUnsavedIndustry(e.target.value)}
                placeholder="e.g., Enterprise CRM and Sales Automation"
                className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 mt-1 resize-none"
                rows={3}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={() => setShowSettings(false)}
              variant="outline"
              className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveSettings}
              className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white"
            >
              Save
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
