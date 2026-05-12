export interface Customer {
  name: string
  accountAge: number
  employees: number
  cardsIssued: number
  currencies: string[]
  monthlyTransferVolume: number
  quarterlyFxVolume: number
  idleUsdBalance: number
  idleBalanceDays: number
  thirdPartyProcessors: string[]
  quarterlyStripeFees: number
  quarterlyBankWireFees: number
  hasForwardContracts: boolean
  hasPaymentAcceptance: boolean
  hasSpendManagement: boolean
  lastTransferAmount: number
  lastTransferCurrency: string
}

export const CUSTOMER: Customer = {
  name: 'TechFlow Ltd',
  accountAge: 8,
  employees: 12,
  cardsIssued: 0,
  currencies: ['USD', 'GBP', 'EUR'],
  monthlyTransferVolume: 220000,
  quarterlyFxVolume: 680000,
  idleUsdBalance: 142000,
  idleBalanceDays: 38,
  thirdPartyProcessors: ['Stripe'],
  quarterlyStripeFees: 8400,
  quarterlyBankWireFees: 2100,
  hasForwardContracts: false,
  hasPaymentAcceptance: false,
  hasSpendManagement: false,
  lastTransferAmount: 47000,
  lastTransferCurrency: 'GBP',
}
