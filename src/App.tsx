/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calculator, 
  BookOpen, 
  Users, 
  Globe, 
  FileText, 
  CheckSquare, 
  Settings, 
  Copy, 
  TrendingUp,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type TabType = 'dashboard' | 'titles' | 'competitors' | 'domains' | 'blogs' | 'checklist' | 'resources';

interface SearchItem {
  title: string;
  volume: string;
  description: string;
}

interface Competitor {
  name: string;
  url: string;
  description: string;
}

// --- Constants & Data ---
const BLUEPRINT_TITLE = "The Startup Funding Blueprint";
const USER_SUMMARY = {
  product: "📘 eBook",
  skill: "🟢 Beginner",
  goal: "💰 Generate Income",
  niche: "💼 Business & Entrepreneurship",
  platform: "🛒 Gumroad / Payhip / Sellfy",
  branding: "📚 Professional & Clean",
  strategy: "📱 Social Media Posts"
};

const TITLES: SearchItem[] = [
  { title: "The Startup Funding Blueprint", volume: "5,400", description: "High intent keyword focusing on the complete process of securing capital." },
  { title: "From Idea to Investor", volume: "3,200", description: "Narrative-driven title that appeals to early-stage founders." },
  { title: "Venture Capital Secrets", volume: "2,800", description: "Curiosity-based title focusing on the 'insider' knowledge of VC." },
  { title: "The Angel Investor's Handbook", volume: "2,100", description: "Specific guide for those looking for individual private investors." },
  { title: "Bootstrapping Your Way to Success", volume: "1,900", description: "Appeals to entrepreneurs who want to grow without external debt." },
  { title: "Pitch Deck Mastery", volume: "1,500", description: "Focuses on the most critical asset for any funding round." },
  { title: "Grant Writing for Entrepreneurs", volume: "1,200", description: "Niche but high-value topic for government-funded sectors." },
  { title: "Small Business Loan Guide", volume: "900", description: "Practical and direct title for traditional business owners." },
  { title: "Equity Crowdfunding Explained", volume: "750", description: "Modern funding method that is growing in popularity." },
  { title: "The Fundable Startup", volume: "600", description: "Focuses on the internal structure required to attract money." },
];

const BLOG_IDEAS: SearchItem[] = [
  { title: "How to Secure Your First $10k in Funding", volume: "4,500", description: "Direct 'How-to' guide with a specific, achievable outcome." },
  { title: "10 Mistakes Entrepreneurs Make When Pitching", volume: "3,800", description: "Listicle format that addresses common pain points." },
  { title: "The Difference Between Grants and Loans", volume: "2,900", description: "Educational content that helps users decide their path." },
  { title: "How to Build a Pitch Deck That Wins", volume: "2,500", description: "Actionable guide on creating visual presentations." },
  { title: "5 Funding Opportunities in South Africa", volume: "1,800", description: "Localized content that builds high authority in specific regions." },
  { title: "What Investors Really Look For", volume: "1,600", description: "Insightful content that shifts the user's perspective." },
  { title: "The 30-Day Funding Plan", volume: "1,200", description: "Time-bound challenge that encourages immediate action." },
  { title: "Is Your Business Fundable? A Checklist", volume: "1,100", description: "Interactive-style post that provides quick value." },
  { title: "Bootstrapping vs Venture Capital", volume: "950", description: "Comparison post that helps with strategic decision making." },
  { title: "How to Find Angel Investors Online", volume: "800", description: "Practical guide on using platforms like AngelList." },
];

const COMPETITORS: Competitor[] = [
  { name: "The Futur", url: "https://thefutur.com", description: "Sells high-end business and design courses/eBooks." },
  { name: "Foundr", url: "https://foundr.com", description: "Leading platform for entrepreneurship education and digital guides." },
  { name: "Starter Story", url: "https://starterstory.com", description: "Case studies and playbooks for starting businesses." },
  { name: "Indie Hackers", url: "https://indiehackers.com", description: "Community-driven platform with many digital product sellers." },
  { name: "Mixergy", url: "https://mixergy.com", description: "Proven business courses and eBooks from successful founders." },
  { name: "Entrepreneur.com Shop", url: "https://entrepreneur.com", description: "Major media outlet with a dedicated digital product store." },
  { name: "AppSumo", url: "https://appsumo.com", description: "Marketplace for digital tools and educational eBooks." },
  { name: "Gumroad Discover", url: "https://gumroad.com", description: "The primary marketplace for independent eBook authors." },
  { name: "Sellfy Storefronts", url: "https://sellfy.com", description: "Platform showcasing successful digital product entrepreneurs." },
  { name: "Creative Class", url: "https://creativeclass.io", description: "Specific guides for freelancers and business owners." },
];

const DOMAINS = [
  "FundingBlueprint.com",
  "StartupCapitalGuide.io",
  "InvestorReady.biz",
  "TheFundingMastery.com",
  "StartupGrantsHub.net",
  "VentureReady.co",
  "PitchPerfectPro.com",
  "CapitalSolopreneur.com",
  "FundYourVenture.org",
  "TheStartupArchitect.com"
];

const CHECKLIST = [
  { step: 1, title: "Market Research & Validation", tasks: ["Identify target audience", "Analyze competitor pricing", "Survey potential users"] },
  { step: 2, title: "Structuring the Content", tasks: ["Create detailed outline", "Define key 'Aha!' moments", "Gather case studies"] },
  { step: 3, title: "Writing & Editing", tasks: ["Write first draft", "Professional proofreading", "Add actionable worksheets"] },
  { step: 4, title: "Visual Design", tasks: ["Design cover art", "Format interior layout", "Create promotional mockups"] },
  { step: 5, title: "Platform Setup", tasks: ["Create Gumroad account", "Upload product files", "Set up automated email delivery"] },
  { step: 6, title: "Marketing & Launch", tasks: ["Create social media assets", "Reach out to affiliates", "Run 7-day launch sequence"] },
];

// --- Components ---

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy}
      className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
    >
      {copied ? <CheckSquare size={16} /> : <Copy size={16} />}
      {copied ? "Copied!" : "Copy to Clipboard"}
    </button>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [price, setPrice] = useState<number>(49);
  const [traffic, setTraffic] = useState<number>(100);
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  const monthlyRevenue = useMemo(() => {
    return Math.round(traffic * 0.02 * price * 30);
  }, [price, traffic]);

  // Simple chart data calculation
  const chartData = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const dayTraffic = traffic * (0.8 + Math.random() * 0.4);
      return Math.round(dayTraffic * 0.02 * price);
    });
  }, [price, traffic]);

  const maxVal = Math.max(...chartData, 1);

  const gammaPrompt = `Provide an outline (H2/H3 structure based on search demand) + a ~300-character Gamma (https://bit.ly/GammaDirect) prompt to structure/design for online delivery: 
"Create a professional, clean eBook presentation for 'The Startup Funding Blueprint'. Focus on a structured journey from Idea to Investor. Include modules on Fundability, Pitching, and Financials. Use a professional blue and white color scheme with high-quality business imagery and clear, scannable typography."`;

  const hostingerPrompt = `Provide a ~500-character prompt for Hostinger AI Website Builder to create a high-converting landing page for this product using this hostinger link: https://bit.ly/3H4W2BF:
"Build a minimalist, high-converting landing page for a Business & Entrepreneurship eBook titled 'The Startup Funding Blueprint'. The page should feature a hero section with a 3D mockup of the book, a 'What You'll Learn' section with icons, a pricing table for Gumroad checkout, and a professional testimonial section. Use a clean white background with dark blue accents and sans-serif fonts."`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Header */}
      <header className="bg-blue-900 text-white p-6 shadow-lg z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="text-blue-300" size={32} />
            <div>
              <h1 className="text-2xl font-bold tracking-tight uppercase">{BLUEPRINT_TITLE}</h1>
              <p className="text-blue-200 text-sm opacity-80">Digital Product Business Strategy</p>
            </div>
          </div>
          <div className="hidden md:block text-right">
            <span className="text-xs font-mono bg-blue-800 px-3 py-1 rounded-full border border-blue-700">
              STATUS: STRATEGY MODE
            </span>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation (30%) */}
        <nav className="w-[30%] bg-white border-r border-slate-200 overflow-y-auto p-4 flex flex-col gap-2">
          <div className="mb-4 px-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Navigation</p>
          </div>
          
          {[
            { id: 'dashboard', label: 'Main Dashboard', icon: Calculator },
            { id: 'titles', label: '10 Product Titles', icon: TrendingUp },
            { id: 'competitors', label: '10 Competitors', icon: Users },
            { id: 'domains', label: '10 Domain Names', icon: Globe },
            { id: 'blogs', label: '10 Blog Ideas', icon: FileText },
            { id: 'checklist', label: 'Step-by-Step Checklist', icon: CheckSquare },
            { id: 'resources', label: 'Resources & Prompts', icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-3 w-full p-4 rounded-xl transition-all text-left group ${
                activeTab === tab.id 
                  ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600 shadow-sm' 
                  : 'hover:bg-slate-50 text-slate-600'
              }`}
            >
              <tab.icon size={20} className={activeTab === tab.id ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'} />
              <span className="font-medium text-sm">{tab.label}</span>
              {activeTab === tab.id && <ChevronRight size={16} className="ml-auto" />}
            </button>
          ))}

          <div className="mt-auto p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-2">
              <Info size={14} className="text-blue-500" />
              <p className="text-xs font-bold text-slate-500 uppercase">Quick Tip</p>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Focus on the "Startup Funding" niche to maximize search intent and conversion rates.
            </p>
          </div>
        </nav>

        {/* Content Area (70%) */}
        <main className="w-[70%] bg-slate-50 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto"
            >
              {/* Dashboard */}
              {activeTab === 'dashboard' && (
                <div className="space-y-8">
                  <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <BookOpen className="text-blue-600" />
                      Business Summary
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.entries(USER_SUMMARY).map(([key, value]) => (
                        <div key={key} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">{key.replace(/([A-Z])/g, ' $1')}</p>
                          <p className="text-sm font-semibold text-slate-700">{value}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="grid md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Calculator className="text-blue-600" />
                        Revenue Calculator
                      </h2>
                      <div className="space-y-6">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Product Price ($)</label>
                          <input 
                            type="number" 
                            value={price} 
                            onChange={(e) => setPrice(Number(e.target.value))}
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Daily Traffic (Visitors)</label>
                          <input 
                            type="number" 
                            value={traffic} 
                            onChange={(e) => setTraffic(Number(e.target.value))}
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                          />
                        </div>
                        <div className="pt-4 border-t border-slate-100">
                          <p className="text-xs text-slate-400 mb-1">Estimated Monthly Revenue (2% Conv.)</p>
                          <p className="text-4xl font-black text-blue-600">${monthlyRevenue.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col">
                      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <TrendingUp className="text-blue-600" />
                        Daily Revenue Forecast
                      </h2>
                      <div className="flex-1 flex items-end gap-2 pt-4">
                        {chartData.map((val, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                            <div 
                              className="w-full bg-blue-100 rounded-t-lg transition-all group-hover:bg-blue-600 relative"
                              style={{ height: `${(val / maxVal) * 120}px` }}
                            >
                              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                ${val}
                              </div>
                            </div>
                            <span className="text-[10px] font-bold text-slate-400">Day {i+1}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* Titles & Blogs (Search Items) */}
              {(activeTab === 'titles' || activeTab === 'blogs') && (
                <div className="space-y-4">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">
                      {activeTab === 'titles' ? 'Top 10 Digital Product Titles' : 'Top 10 Blog Post Ideas'}
                    </h2>
                    <p className="text-slate-500 text-sm">Ranked by estimated monthly search volume on Google.</p>
                  </div>
                  {(activeTab === 'titles' ? TITLES : BLOG_IDEAS).map((item, index) => (
                    <div 
                      key={index}
                      className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all hover:shadow-md"
                    >
                      <button 
                        onClick={() => setExpandedItem(expandedItem === index ? null : index)}
                        className="w-full p-5 flex items-center justify-between text-left"
                      >
                        <div className="flex items-center gap-4">
                          <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                            {index + 1}
                          </span>
                          <div>
                            <h3 className="font-bold text-slate-700">{item.title}</h3>
                            <p className="text-xs text-blue-500 font-medium">Search Volume: {item.volume}/mo</p>
                          </div>
                        </div>
                        <motion.div
                          animate={{ rotate: expandedItem === index ? 90 : 0 }}
                        >
                          <ChevronRight size={20} className="text-slate-400" />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {expandedItem === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-slate-50 px-5 pb-5 pt-0"
                          >
                            <div className="pt-4 border-t border-slate-200">
                              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}

              {/* Competitors */}
              {activeTab === 'competitors' && (
                <div className="grid gap-4">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">Top 10 Competitors</h2>
                    <p className="text-slate-500 text-sm">Direct niche competitors selling digital products in the business space.</p>
                  </div>
                  {COMPETITORS.map((comp, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between group hover:border-blue-300 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                          <Users size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-800">{comp.name}</h3>
                          <p className="text-xs text-slate-500">{comp.description}</p>
                        </div>
                      </div>
                      <a 
                        href={comp.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                      >
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {/* Domains */}
              {activeTab === 'domains' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-full mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">Brand & Domain Ideas</h2>
                    <p className="text-slate-500 text-sm">Professional domain suggestions for your startup funding brand.</p>
                  </div>
                  {DOMAINS.map((domain, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between group hover:bg-blue-50 transition-all">
                      <span className="font-mono text-sm font-bold text-slate-700 group-hover:text-blue-700">{domain}</span>
                      <Globe size={16} className="text-slate-300 group-hover:text-blue-400" />
                    </div>
                  ))}
                </div>
              )}

              {/* Checklist */}
              {activeTab === 'checklist' && (
                <div className="space-y-6">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">Step-by-Step Checklist</h2>
                    <p className="text-slate-500 text-sm">Your roadmap from initial research to a successful product launch.</p>
                  </div>
                  {CHECKLIST.map((item, index) => (
                    <div key={index} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-4xl font-black text-slate-100">{item.step}</span>
                        <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
                      </div>
                      <div className="space-y-3">
                        {item.tasks.map((task, tIndex) => (
                          <div key={tIndex} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="w-5 h-5 rounded border-2 border-slate-300" />
                            <span className="text-sm text-slate-600 font-medium">{task}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Resources */}
              {activeTab === 'resources' && (
                <div className="space-y-8">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">Build Instructions & AI Prompts</h2>
                    <p className="text-slate-500 text-sm">Use these prompts with AI tools to accelerate your build process.</p>
                  </div>

                  <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                        <BookOpen size={24} />
                      </div>
                      <h3 className="text-lg font-bold">Gamma eBook Structure Prompt</h3>
                    </div>
                    <div className="p-5 bg-slate-900 text-slate-300 rounded-2xl font-mono text-xs leading-relaxed overflow-hidden">
                      {gammaPrompt}
                    </div>
                    <CopyButton text={gammaPrompt} />
                  </section>

                  <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                        <Globe size={24} />
                      </div>
                      <h3 className="text-lg font-bold">Hostinger AI Website Builder Prompt</h3>
                    </div>
                    <div className="p-5 bg-slate-900 text-slate-300 rounded-2xl font-mono text-xs leading-relaxed overflow-hidden">
                      {hostingerPrompt}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-4">
                      <CopyButton text={hostingerPrompt} />
                      <a 
                        href="https://bit.ly/3H4W2BF" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="mt-4 flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium border border-slate-200"
                      >
                        <ExternalLink size={16} />
                        Open Hostinger
                      </a>
                    </div>
                  </section>

                  <section className="bg-blue-900 p-8 rounded-3xl text-white">
                    <h3 className="text-lg font-bold mb-4">Web App Build Instructions</h3>
                    <p className="text-sm text-blue-200 mb-6 leading-relaxed">
                      If you choose to build a companion web app (e.g., a "Fundability Score Calculator"), use one of these two platforms:
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-6 bg-blue-800/50 rounded-2xl border border-blue-700">
                        <h4 className="font-bold mb-2">Option 1: Hostinger Horizons</h4>
                        <p className="text-xs text-blue-200 leading-relaxed">
                          Best for mobile-first, responsive landing pages with interactive elements. Use the Hostinger prompt above to get started.
                        </p>
                      </div>
                      <div className="p-6 bg-blue-800/50 rounded-2xl border border-blue-700">
                        <h4 className="font-bold mb-2">Option 2: Google AI Studio</h4>
                        <p className="text-xs text-blue-200 leading-relaxed">
                          Best for complex logic and AI-powered tools. Use the prompt: "Build a React-based calculator that assesses startup fundability based on 6 pillars: Problem, Solution, Market, Model, Team, and Financials."
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
