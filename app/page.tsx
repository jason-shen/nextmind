'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  ArrowRight,
  BarChart3,
  Brain,
  CalendarDays,
  CheckCircle2,
  Clock,
  Database,
  Globe,
  Mail,
  MessageSquare,
  PhoneCall,
  Shield,
  Sparkles,
  Users,
  Zap
} from 'lucide-react';

const heroHighlights = [
  'Plain-English setup with zero coding on your side',
  'Works with Xero, Shopify, HubSpot, Slack, Gmail and more',
  'Local support available within NZ business hours'
];

const workflowWins = [
  {
    industry: 'Real Estate',
    result: 'Trade Me enquiries drop into Gmail, get an instant AI-written reply, and create a follow-up task in HubSpot.',
    timeSaved: '4 hrs/week saved'
  },
  {
    industry: 'Accounting',
    result: 'Supplier invoices are scanned, approved, and reconciled inside Xero without retyping line items.',
    timeSaved: '8 hrs/week saved'
  },
  {
    industry: 'E-commerce',
    result: 'Daily Shopify sales, refund flags, and stock levels post to Slack with links to the right Google Sheets.',
    timeSaved: '2 hrs/day saved'
  },
  {
    industry: 'Hospitality',
    result: 'Guest surveys feed into Notion, get AI-summarised, and trigger SMS alerts for anything that needs attention.',
    timeSaved: '5 hrs/week saved'
  }
];

const faqs = [
  {
    question: 'Do I need to understand automation tools like n8n or Zapier?',
    answer:
      'No. We interview your team, document the workflow, and build the automations for you. You get clear walkthrough videos and a phone number to call if anything needs tweaking.'
  },
  {
    question: 'How quickly will we see time savings?',
    answer:
      'Most clients have their first automation live within 10 business days of the audit call, with measurable time savings in the first month. We prioritise the highest-impact workflow first.'
  },
  {
    question: 'Can you work with the tools we already use?',
    answer:
      'Yes. We regularly connect systems like Xero, Slack, Gmail, Notion, HubSpot, Airtable, and bespoke tools. If you have an API or even just CSV exports, we can build around it.'
  },
  {
    question: 'What happens after launch?',
    answer:
      'You stay supported. We monitor the automations, handle updates when your processes change, and train new team members so the workflows keep delivering value.'
  },
  {
    question: 'Is my data secure?',
    answer:
      'All workflows run in secure environments that you control. We follow least-privilege access, keep detailed logs, and document every connection so you always know where data flows.'
  }
];

const contactEmail = 'hello@nextmind.co.nz';
const auditLink = '#contact';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const companySchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'nextMind',
    url: 'https://www.nextmind.co.nz',
    description:
      'nextMind helps New Zealand businesses automate admin, reporting, and customer comms with AI-powered workflows built on n8n, APIs, and custom AI agents.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Auckland',
      addressCountry: 'NZ'
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'New Zealand'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: contactEmail,
      availableLanguage: ['en'],
      areaServed: 'NZ'
    },
    serviceType: [
      'AI automation consulting',
      'Workflow automation implementation',
      'n8n integrations',
      'Custom AI agent support'
    ],
    makesOffer: workflowWins.map((win) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `${win.industry} automation`,
        description: win.result
      }
    }))
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <script
        key="localbusiness"
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(companySchema) }}
      />
      <script
        key="faqpage"
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-600" aria-hidden />
              <span className="font-bold text-xl text-slate-900">nextMind</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#solution" className="text-slate-600 hover:text-slate-900 transition-colors">
                Services
              </a>
              <a href="#how-it-works" className="text-slate-600 hover:text-slate-900 transition-colors">
                How It Works
              </a>
              <a href="#workflows" className="text-slate-600 hover:text-slate-900 transition-colors">
                Examples
              </a>
              <a href="#faq" className="text-slate-600 hover:text-slate-900 transition-colors">
                FAQs
              </a>
              <Button asChild className="bg-blue-600 hover:bg-blue-700">
                <a href={auditLink}>Book Free Audit</a>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-slate-50 to-white opacity-70" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center max-w-4xl mx-auto">
            <div
              className={`transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <Badge className="mb-6 px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-100">
                <Globe className="h-4 w-4 mr-2" aria-hidden />
                AI Automation Agency for New Zealand Businesses
              </Badge>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
                Turn Busywork Into Automated Workflows
                <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Built end-to-end by a local team you can call.
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-slate-600 mb-10 leading-relaxed max-w-3xl mx-auto">
                We connect the tools you already use—Xero, Gmail, Slack, CRMs—so AI and automation handle the admin for
                you. Our specialists capture your process, build it in n8n (an automation platform we manage), and keep
                it running with clear check-ins.
              </p>
              <div className="grid gap-3 sm:grid-cols-3 sm:max-w-3xl mx-auto mb-10 text-left">
                {heroHighlights.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-slate-600">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 mt-1" aria-hidden />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  asChild
                  size="lg"
                  className="text-lg px-8 py-6 bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all"
                >
                  <a href={auditLink}>
                    <Sparkles className="mr-2 h-5 w-5" aria-hidden />
                    Book a Free Automation Audit
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 border-slate-300 hover:bg-slate-50"
                >
                  <a href="#workflows">
                    See Real Examples
                    <ArrowRight className="ml-2 h-5 w-5" aria-hidden />
                  </a>
                </Button>
              </div>
            </div>

            <div className="mt-20 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-20 animate-pulse" />
              </div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-slate-200">
                <div className="flex flex-wrap justify-center items-center gap-8">
                  <ToolIcon name="Xero" />
                  <ToolIcon name="Slack" />
                  <ToolIcon name="Gmail" />
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-xl">
                      <Brain className="h-10 w-10 text-white" aria-hidden />
                    </div>
                    <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl blur-lg opacity-30 animate-pulse" />
                  </div>
                  <ToolIcon name="Notion" />
                  <ToolIcon name="HubSpot" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Manual Admin Is Costing Your Team Every Week
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Copying data between tools, chasing invoices, and writing the same updates is draining hours. Let our
              automations do it in the background while you stay focused on customers.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 text-left text-slate-200">
              <PainPoint text="New leads wait hours for a reply and slip away." />
              <PainPoint text="Your best staff spend mornings moving data into Xero or spreadsheets." />
              <PainPoint text="Managers struggle to see what’s happening without manual reports." />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="bg-slate-100 rounded-2xl p-8 shadow-md border border-slate-200">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">In simple terms, how it works</h3>
              <p className="text-slate-600 mb-4">
                Think of automation as a digital teammate that clicks the buttons for you. We observe how your staff move
                data between systems today, then build a secure workflow that repeats those steps automatically—sending
                emails, updating Xero, logging notes, or creating tasks exactly when they&apos;re needed.
              </p>
              <p className="text-slate-600">
                You keep using the same software; we just connect them behind the scenes so nothing falls through the
                cracks and your team reclaims hours every week.
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 shadow-md border border-slate-200">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">Who we help most often</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mt-1" aria-hidden />
                  Real estate agencies wanting Trade Me and open-home follow-up automated.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mt-1" aria-hidden />
                  Accounting and bookkeeping firms looking to remove manual Xero data entry.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mt-1" aria-hidden />
                  E-commerce and retail teams syncing Shopify, POS, and inventory updates automatically.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mt-1" aria-hidden />
                  Professional services teams needing instant client comms and reporting (legal, consulting, marketing).
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mt-1" aria-hidden />
                  Operations leaders who want human-friendly automation without hiring developers.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="solution" className="py-24 px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Workflow Automation Services That Deliver Quick Wins
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We design and implement AI-driven automations for New Zealand teams so everyday processes run accurately
              and on time—without hiring developers or rebuilding your systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <FeatureCard
              icon={<Mail className="h-8 w-8" aria-hidden />}
              title="Lead Responses That Never Sleep"
              description="Our lead follow-up automation watches website forms, Meta ads, and Trade Me listings, replies instantly with a personalised email, and assigns the next action inside your CRM."
            />
            <FeatureCard
              icon={<Database className="h-8 w-8" aria-hidden />}
              title="Finance Without Manual Entry"
              description="Connect Shopify, Stripe, or POS data straight into Xero with automatic coding, approval reminders, and alerts when something needs human review."
            />
            <FeatureCard
              icon={<BarChart3 className="h-8 w-8" aria-hidden />}
              title="Reports Delivered to Your Inbox"
              description="Send managers a daily or weekly email summary that pulls live numbers from Google Sheets, HubSpot, Airtable, or your POS—no spreadsheet copy-and-paste."
            />
            <FeatureCard
              icon={<MessageSquare className="h-8 w-8" aria-hidden />}
              title="AI Assistants for Repetitive Comms"
              description="Use AI assistants to draft replies, summarise meetings, triage support inboxes, or schedule follow-ups while your staff focus on higher-value work."
            />
          </div>

          <div className="text-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <a href={auditLink}>
                <Zap className="mr-2 h-5 w-5" aria-hidden />
                Discover Your Best Automation
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Why Non-Technical Teams Choose nextMind
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We help New Zealand businesses modernise operations with practical, human-friendly automation—no jargon,
              no over-engineering.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <BenefitCard
              icon={<Globe className="h-12 w-12 text-blue-600" aria-hidden />}
              title="Local, Plain-English Delivery"
              description="We work in your timezone, sit in on your team meetings, and translate tech into outcomes your staff understand."
            />
            <BenefitCard
              icon={<Shield className="h-12 w-12 text-blue-600" aria-hidden />}
              title="Secure & Owned by You"
              description="Every workflow runs in infrastructure you control with full documentation, handover, and ongoing monitoring."
            />
            <BenefitCard
              icon={<Users className="h-12 w-12 text-blue-600" aria-hidden />}
              title="Fixed-Fee Launch, Clear Support"
              description="Transparent pricing with defined deliverables, training videos, and optional care plans once you are live."
            />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Our 4-Step Automation Blueprint
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              We handle the heavy lifting while your team stays informed. Most projects go from audit to live automation
              in under four weeks.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <ProcessStep
              number="1"
              title="Discover"
              description="We map your manual steps, identify quick wins, and quantify the hours we can win back."
            />
            <ProcessStep
              number="2"
              title="Prototype"
              description="You see a working demo in days. We gather feedback and make sure the workflow feels natural."
            />
            <ProcessStep
              number="3"
              title="Launch"
              description="We deploy to your systems, run acceptance tests, and train your team with short videos."
            />
            <ProcessStep
              number="4"
              title="Support"
              description="We monitor, optimise, and extend automations as your processes evolve."
            />
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <a href={auditLink}>Book Your Free Automation Audit</a>
            </Button>
          </div>
        </div>
      </section>

      <section id="workflows" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Everyday Workflows We&apos;ve Automated
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Real examples of how AI and automation give small and mid-sized NZ businesses hours back.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {workflowWins.map((win) => (
              <WorkflowCard key={win.industry} {...win} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Trusted by NZ Businesses
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We partner with teams that want to scale without adding overhead.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <TestimonialCard
              quote="nextMind rebuilt our guest follow-up in a week. Now updates hit inboxes before we’ve even left the property, and the managers get a tidy summary without chasing anyone."
              author="Mia L."
              role="Boutique Hotel Manager"
            />
            <TestimonialCard
              quote="We never touched n8n ourselves—they designed it, trained our sales reps, and still keep an eye on it every month. We closed two extra deals in the first fortnight."
              author="Ben T."
              role="SaaS Founder, Auckland"
            />
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 to-slate-800 text-white scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Simple, Transparent Packages
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Each engagement includes discovery workshops, implementation, documentation, and launch support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <PricingCard
              name="Starter"
              description="Perfect for proving ROI with one or two automations."
              price="From $2,200"
              currency="NZD + GST"
              perks={[
                '2-hour discovery and workflow mapping',
                'Implementation in your n8n or hosted workspace',
                '14 days of launch support and tweaks'
              ]}
            />
            <PricingCard
              name="Growth"
              description="Ideal for teams rolling automation across several processes."
              price="From $6,500"
              currency="NZD + GST"
              featured
              perks={[
                'Up to 10 connected workflows',
                'Team training + video handovers',
                'Proactive monitoring for 60 days'
              ]}
            />
            <PricingCard
              name="Enterprise"
              description="For complex systems or compliance-heavy environments."
              price="Custom Quote"
              currency="Tailored proposal from $12k"
              perks={[
                'Architecture & security review',
                '24/7 monitoring and on-call support',
                'Co-design with your IT and data teams'
              ]}
            />
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
              <a href={auditLink}>Get Your Custom Quote</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <p className="text-slate-600">
            Our systems run on secure, open-source automation frameworks trusted by thousands of companies worldwide.
          </p>
          <p className="text-sm text-slate-500">
            No lock-in. Full data control. Powered by open technologies such as n8n, Python, and OpenAI APIs.
          </p>
        </div>
      </section>

      <section
        id="contact"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-cyan-600 text-white scroll-mt-24"
        aria-labelledby="contact-heading"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-12 md:grid-cols-2 items-start">
            <div>
              <Badge className="mb-6 px-4 py-2 bg-white/20 text-white hover:bg-white/30">
                Book a Free Automation Audit
              </Badge>
              <h2 id="contact-heading" className="text-4xl sm:text-5xl font-bold mb-6">
                Let’s Map Your First Automation
              </h2>
              <p className="text-xl text-blue-50 mb-8">
                Tell us what’s slowing your team down. We’ll document the workflow, show you the time you can save, and
                outline the rollout plan—at no cost.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 mt-1 text-white" aria-hidden />
                  <span>Free 30-minute discovery call with an NZ-based automation specialist.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 mt-1 text-white" aria-hidden />
                  <span>Receive a tailored automation roadmap with estimated time savings.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 mt-1 text-white" aria-hidden />
                  <span>Decide at your own pace—no obligation and no lock-in contracts.</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-slate-100 text-lg px-8 py-6"
                >
                  <a href={`mailto:${contactEmail}?subject=Free%20Automation%20Audit`}>
                    <Sparkles className="mr-2 h-5 w-5" aria-hidden />
                    Email Us to Book
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 border-white/50 text-white hover:bg-white/10"
                >
                  <a href="#faq">
                    Explore FAQs
                    <ArrowRight className="ml-2 h-5 w-5" aria-hidden />
                  </a>
                </Button>
              </div>
              <p className="mt-6 text-sm text-blue-100">
                Prefer to chat first? Include your phone number when you email us and we’ll call back within one business
                day.
              </p>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-8 space-y-6">
              <div className="flex items-start gap-4">
                <CalendarDays className="h-10 w-10 text-white" aria-hidden />
                <div>
                  <h3 className="text-2xl font-semibold mb-2">What happens after you book?</h3>
                  <p className="text-blue-100">
                    A simple, guided process that keeps you in control while we handle the tech.
                  </p>
                </div>
              </div>
              <div className="space-y-5 text-blue-50">
                <ContactStep
                  title="Day 0: Discovery call"
                  description="We listen, gather screenshots, and agree on success metrics."
                />
                <ContactStep
                  title="Day 3-5: Prototype walkthrough"
                  description="You test drive the automation in a safe environment and approve tweaks."
                />
                <ContactStep
                  title="Week 2-4: Launch & training"
                  description="We deploy to production, record short video guides, and stay on standby."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">
              Straight answers for owners and operators who want results without the tech headache.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-slate-600">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-8 w-8 text-blue-400" aria-hidden />
                <span className="font-bold text-xl">nextMind</span>
              </div>
              <p className="text-slate-400">
                AI automation for New Zealand businesses. Built on open technology, delivered by a local team.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="#solution" className="hover:text-white transition-colors">
                    AI Automation Strategy
                  </a>
                </li>
                <li>
                  <a href="#workflows" className="hover:text-white transition-colors">
                    Workflow Implementation
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white transition-colors">
                    Training & Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href={auditLink} className="hover:text-white transition-colors">
                    Book a Free Audit
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href={`mailto:${contactEmail}`} className="hover:text-white transition-colors">
                    {contactEmail}
                  </a>
                </li>
                <li>Auckland, New Zealand</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>2025 nextMind.co.nz. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ToolIcon({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
        <span className="text-2xl font-bold text-slate-700">{name.slice(0, 1)}</span>
      </div>
      <span className="text-sm text-slate-600 font-medium">{name}</span>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg h-full">
      <CardHeader>
        <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-600">{icon}</div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base text-slate-600">{description}</CardDescription>
      </CardContent>
    </Card>
  );
}

function BenefitCard({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  );
}

function ProcessStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="relative text-center bg-white rounded-xl shadow-lg p-6">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 text-white rounded-full text-2xl font-bold mb-4 shadow-lg">
        {number}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  );
}

function TestimonialCard({ quote, author, role }: { quote: string; author: string; role: string }) {
  return (
    <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
      <CardContent className="pt-6">
        <div className="mb-4">
          <svg className="h-8 w-8 text-blue-600 opacity-50" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
        </div>
        <p className="text-lg text-slate-700 mb-6 italic">“{quote}”</p>
        <div>
          <p className="font-semibold text-slate-900">{author}</p>
          <p className="text-sm text-slate-600">{role}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function PricingCard({
  name,
  description,
  price,
  currency,
  featured = false,
  perks = []
}: {
  name: string;
  description: string;
  price: string;
  currency: string;
  featured?: boolean;
  perks?: string[];
}) {
  return (
    <Card
      className={`${
        featured ? 'border-4 border-cyan-400 shadow-2xl scale-105' : 'border-slate-700'
      } bg-white text-slate-900 relative h-full flex flex-col`}
    >
      {featured && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-1">Most Popular</Badge>
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-2xl">{name}</CardTitle>
        <CardDescription className="text-slate-600">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <div className="mb-6">
          <span className="text-4xl font-bold">{price}</span>
          {currency && <span className="text-slate-600 ml-2 text-sm">{currency}</span>}
        </div>
        {perks.length > 0 && (
          <ul className="space-y-3 mb-6 text-sm text-slate-600">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5" aria-hidden />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        )}
        <Button className="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white">Get Started</Button>
      </CardContent>
    </Card>
  );
}

function PainPoint({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 bg-white/10 border border-white/20 rounded-lg p-4">
      <CheckCircle2 className="h-5 w-5 text-cyan-300 mt-1" aria-hidden />
      <span>{text}</span>
    </div>
  );
}

function WorkflowCard({
  industry,
  result,
  timeSaved
}: {
  industry: string;
  result: string;
  timeSaved: string;
}) {
  return (
    <Card className="h-full border-slate-200 shadow-md hover:shadow-lg transition-shadow">
      <CardHeader className="pb-4">
        <Badge className="w-fit bg-blue-100 text-blue-700 hover:bg-blue-100">{industry}</Badge>
        <CardTitle className="text-lg mt-4 text-slate-900">{result}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-sm font-semibold text-green-600">
          <Clock className="h-4 w-4" aria-hidden />
          {timeSaved}
        </div>
      </CardContent>
    </Card>
  );
}

function ContactStep({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <PhoneCall className="h-6 w-6 text-white flex-shrink-0" aria-hidden />
      <div>
        <h4 className="text-lg font-semibold text-white">{title}</h4>
        <p className="text-sm text-blue-100">{description}</p>
      </div>
    </div>
  );
}
