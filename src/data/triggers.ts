import { Customer } from './customer'

export type TriggerCategory = 'payments' | 'cards' | 'fx-forwards' | 'yield'

export interface ContextualNudge {
  page: 'transfers' | 'team' | 'accounts'
  headline: string
  subline: string
}

export interface Insight {
  id: string
  category: TriggerCategory
  priority: number
  product: string
  productColorClass: string
  opportunityBarHeadline: string
  opportunityBarCta: string
  insightTitle: string
  yourSituationPoints: string[]
  theGap: string
  howAirwallexHelps: string
  estimatedAnnualSavings: number
  estimatedSavingsLabel: string
  ctaLabel: string
  contextualNudge?: ContextualNudge
}

interface TriggerDef {
  condition: (c: Customer) => boolean
  getInsight: (c: Customer) => Insight
}

const TRIGGERS: TriggerDef[] = [
  {
    condition: (c) => c.thirdPartyProcessors.includes('Stripe') && c.quarterlyStripeFees > 0,
    getInsight: (c) => ({
      id: 'payments-upsell',
      category: 'payments',
      priority: 100,
      product: 'Airwallex Payments',
      productColorClass: 'blue',
      opportunityBarHeadline: `You paid ~$${(c.quarterlyStripeFees).toLocaleString()} in Stripe fees last quarter — see what Airwallex costs`,
      opportunityBarCta: 'Compare costs →',
      insightTitle: 'You could save ~$22,400/year on payment processing',
      yourSituationPoints: [
        `${c.thirdPartyProcessors.join(', ')} detected as your payment processor`,
        `$${(c.quarterlyStripeFees).toLocaleString()} paid in processing fees last quarter`,
        `Estimated $${(c.quarterlyStripeFees * 4).toLocaleString()} annually at current volume`,
      ],
      theGap: `At $${(c.quarterlyStripeFees).toLocaleString()} per quarter, you're on track to spend $${(c.quarterlyStripeFees * 4).toLocaleString()} this year on payment processing fees alone. Stripe charges 2.9% + 30¢ per transaction for most card payments, with additional fees for international cards and currency conversion.`,
      howAirwallexHelps: `Airwallex Payments charges 1.3–1.8% on most transactions with no hidden FX markup — meaningfully lower than Stripe for businesses with international revenue. Setup takes under a day via API or no-code payment links.`,
      estimatedAnnualSavings: 22400,
      estimatedSavingsLabel: 'estimated annual savings vs. Stripe',
      ctaLabel: 'Set up Airwallex Payments →',
      contextualNudge: {
        page: 'transfers',
        headline: 'Stripe payouts detected in your account',
        subline: `Your last 3 months cost $${(c.quarterlyStripeFees).toLocaleString()} in Stripe fees. Airwallex Payments typically saves 1–1.4% per transaction at your volume.`,
      },
    }),
  },
  {
    condition: (c) => c.cardsIssued === 0 && c.employees >= 3,
    getInsight: (c) => ({
      id: 'cards-upsell',
      category: 'cards',
      priority: 80,
      product: 'Airwallex Cards',
      productColorClass: 'violet',
      opportunityBarHeadline: `${c.employees} employees, 0 Airwallex cards — you're missing ~$4,300/yr in cashback`,
      opportunityBarCta: 'Issue cards free →',
      insightTitle: `Issue cards to your ${c.employees}-person team — free, with 1% cashback`,
      yourSituationPoints: [
        `${c.employees} active team members, 0 Airwallex cards issued`,
        `Estimated avg. team spend: $3,000/person/month on business expenses`,
        `At 1% cashback: $${(c.employees * 3000 * 12 * 0.01).toLocaleString()}/year unclaimed`,
      ],
      theGap: `Your team is currently using personal cards or a third-party corporate card — which means you're missing out on cashback, losing visibility into employee spend, and manually reconciling expenses at month end.`,
      howAirwallexHelps: `Airwallex Cards are free to issue, work in 150+ currencies at interbank FX rates, and come with built-in spend controls and real-time notifications. Issue cards to all ${c.employees} employees in minutes with no credit check required.`,
      estimatedAnnualSavings: Math.round(c.employees * 3000 * 12 * 0.01),
      estimatedSavingsLabel: 'estimated annual cashback at 1% on team spend',
      ctaLabel: 'Issue team cards →',
      contextualNudge: {
        page: 'team',
        headline: `Your ${c.employees}-person team has no Airwallex Cards`,
        subline: `Free to issue, 1% cashback on spend, real-time spend controls. ${c.employees} employees × avg $3K/mo = ~$${(c.employees * 3000 * 12 * 0.01).toLocaleString()}/yr cashback.`,
      },
    }),
  },
  {
    condition: (c) => !c.hasForwardContracts && c.quarterlyFxVolume > 100000,
    getInsight: (c) => ({
      id: 'fx-forwards',
      category: 'fx-forwards',
      priority: 90,
      product: 'FX Forwards',
      productColorClass: 'emerald',
      opportunityBarHeadline: `$${(c.quarterlyFxVolume / 1000).toFixed(0)}K in FX last quarter — rate volatility cost you an estimated $6,200`,
      opportunityBarCta: 'Lock rates →',
      insightTitle: 'Protect your FX margins with forward rate contracts',
      yourSituationPoints: [
        `$${c.quarterlyFxVolume.toLocaleString()} converted across ${c.currencies.length} currencies last quarter`,
        `All conversions executed at spot rate — zero rate protection in place`,
        `GBP/USD moved ~1.8% last quarter, costing ~$6,200 on your volume`,
      ],
      theGap: `Executing all FX at spot rates exposes TechFlow to currency swings at the worst possible moments — typically when you're under payment deadlines. A 2% adverse move on $${(c.quarterlyFxVolume).toLocaleString()} in quarterly volume is a $${(c.quarterlyFxVolume * 0.02).toLocaleString()} hit to your margins.`,
      howAirwallexHelps: `Airwallex FX Forwards let you lock in today's rate for transfers up to 12 months out — at no extra cost. For predictable obligations like payroll, supplier payments, or SaaS subscriptions, this eliminates FX risk entirely and makes budgeting exact.`,
      estimatedAnnualSavings: 9800,
      estimatedSavingsLabel: 'estimated annual savings from rate protection',
      ctaLabel: 'Set up a forward contract →',
      contextualNudge: {
        page: 'transfers',
        headline: 'You have no forward contracts set up',
        subline: `$${(c.quarterlyFxVolume).toLocaleString()} in FX last quarter, all at spot rate. Locking even 50% of your recurring transfers with forwards could save ~$4,900/yr.`,
      },
    }),
  },
  {
    condition: (c) => c.idleUsdBalance > 50000 && c.idleBalanceDays > 14,
    getInsight: (c) => ({
      id: 'yield-idle',
      category: 'yield',
      priority: 70,
      product: 'Airwallex Yield',
      productColorClass: 'amber',
      opportunityBarHeadline: `$${c.idleUsdBalance.toLocaleString()} USD idle for ${c.idleBalanceDays} days — earn 4.6% APY with no lock-up`,
      opportunityBarCta: 'Explore Yield →',
      insightTitle: `Your $${c.idleUsdBalance.toLocaleString()} USD balance is earning 0%`,
      yourSituationPoints: [
        `$${c.idleUsdBalance.toLocaleString()} USD has been sitting in your account for ${c.idleBalanceDays} days`,
        `Current yield: 0% — this balance is not enrolled in any interest product`,
        `Opportunity cost at 4.6% APY: ~$${Math.round(c.idleUsdBalance * 0.046 * (c.idleBalanceDays / 365)).toLocaleString()} already foregone`,
      ],
      theGap: `Every day $${c.idleUsdBalance.toLocaleString()} sits idle, you're leaving ~$${Math.round(c.idleUsdBalance * 0.046 / 365).toLocaleString()} on the table. Over a full year, that's $${Math.round(c.idleUsdBalance * 0.046).toLocaleString()} in foregone yield — effectively a silent cost of holding cash.`,
      howAirwallexHelps: `Airwallex Yield invests your idle USD into a high-yield money market fund (4.6% APY, current rate) with same-day liquidity. There's no lock-up, no minimum, and you can withdraw anytime without penalty. Your balance stays accessible for transfers at all times.`,
      estimatedAnnualSavings: Math.round(c.idleUsdBalance * 0.046),
      estimatedSavingsLabel: 'estimated annual yield at 4.6% APY',
      ctaLabel: 'Enable Airwallex Yield →',
      contextualNudge: {
        page: 'accounts',
        headline: `$${c.idleUsdBalance.toLocaleString()} earning 0%`,
        subline: `Your USD balance has been idle for ${c.idleBalanceDays} days. Airwallex Yield offers 4.6% APY with no lock-up period — withdraw anytime.`,
      },
    }),
  },
]

export function getActiveInsights(customer: Customer): Insight[] {
  return TRIGGERS
    .filter((t) => t.condition(customer))
    .map((t) => t.getInsight(customer))
    .sort((a, b) => b.priority - a.priority)
}

export function getTopInsight(customer: Customer): Insight | null {
  const insights = getActiveInsights(customer)
  return insights.length > 0 ? insights[0] : null
}
