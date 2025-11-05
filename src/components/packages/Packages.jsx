import { useState } from 'react'
import { Check, Crown, Zap, Building, Users, CreditCard, Download, FileText, Calendar } from 'lucide-react'

const Packages = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro')
  const [billingCycle, setBillingCycle] = useState('monthly') // monthly, annual

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: { monthly: 0, annual: 0 },
      description: 'Perfect for individuals and small teams',
      icon: Zap,
      color: 'bg-gray-100 text-gray-600',
      features: [
        'Up to 5 team members',
        'Unlimited issues',
        'Basic Kanban board',
        'Calendar view',
        'Basic analytics',
        'Email support'
      ],
      limitations: [
        'No advanced features',
        'No custom fields',
        'No integrations'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: { monthly: 29, annual: 290 },
      description: 'Best for growing teams',
      icon: Crown,
      color: 'bg-primary-100 text-primary-600',
      popular: true,
      features: [
        'Up to 25 team members',
        'Unlimited issues',
        'Advanced Kanban board',
        'Sprint planning',
        'Burndown charts',
        'Advanced analytics',
        'Custom fields',
        'Integrations (GitHub, Slack)',
        'Priority support',
        'Time tracking',
        'Subtasks & dependencies'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: { monthly: 99, annual: 990 },
      description: 'For large organizations',
      icon: Building,
      color: 'bg-purple-100 text-purple-600',
      features: [
        'Unlimited team members',
        'Everything in Pro',
        'Advanced security',
        'SSO authentication',
        'Custom workflows',
        'API access',
        'Dedicated support',
        'Custom integrations',
        'Advanced reporting',
        'White-label options',
        'SLA guarantee'
      ]
    }
  ]

  const currentPlan = plans.find(p => p.id === selectedPlan)

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Choose Your Plan</h1>
        <p className="text-gray-600">Select the perfect plan for your team</p>
      </div>

      {/* Billing Cycle Toggle */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-white rounded-lg border border-gray-300 p-1">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
              billingCycle === 'monthly'
                ? 'bg-primary-600 text-white'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
              billingCycle === 'annual'
                ? 'bg-primary-600 text-white'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Annual
            <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Save 17%</span>
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {plans.map((plan) => {
          const Icon = plan.icon
          const price = plan.price[billingCycle]
          const monthlyPrice = billingCycle === 'annual' ? (price / 12).toFixed(2) : price

          return (
            <div
              key={plan.id}
              className={`bg-white rounded-lg shadow-sm border-2 p-6 relative ${
                plan.popular
                  ? 'border-primary-600 scale-105'
                  : 'border-gray-200 hover:border-primary-300'
              } transition-all`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${plan.color} mb-4`}>
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{plan.description}</p>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-gray-800">${price}</span>
                  <span className="text-gray-600">
                    /{billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>
                {billingCycle === 'annual' && (
                  <p className="text-sm text-gray-500">${monthlyPrice} per month</p>
                )}
              </div>

              <button
                onClick={() => setSelectedPlan(plan.id)}
                className={`w-full py-3 rounded-lg font-medium transition-colors mb-6 ${
                  plan.id === selectedPlan
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : plan.popular
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {plan.id === selectedPlan ? 'Current Plan' : plan.price.monthly === 0 ? 'Get Started' : 'Select Plan'}
              </button>

              <div className="space-y-3">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Check className="text-primary-600 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
                {plan.limitations && plan.limitations.map((limitation, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-4.5 h-4.5 rounded-full border-2 border-gray-300 mt-0.5 flex-shrink-0"></div>
                    <span className="text-sm text-gray-400 line-through">{limitation}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Current Plan Details */}
      {currentPlan && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Current Plan: {currentPlan.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-gray-600 mb-1">Billing Cycle</div>
              <div className="text-lg font-semibold text-gray-800 capitalize">{billingCycle}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Next Billing Date</div>
              <div className="text-lg font-semibold text-gray-800">
                {new Date(Date.now() + (billingCycle === 'monthly' ? 30 : 365) * 24 * 60 * 60 * 1000).toLocaleDateString()}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Amount</div>
              <div className="text-lg font-semibold text-gray-800">
                ${currentPlan.price[billingCycle]}/{billingCycle === 'monthly' ? 'month' : 'year'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FAQ */}
      <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-800 mb-2">Can I change plans anytime?</h3>
            <p className="text-sm text-gray-600">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-800 mb-2">What payment methods do you accept?</h3>
            <p className="text-sm text-gray-600">We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-800 mb-2">Is there a free trial?</h3>
            <p className="text-sm text-gray-600">Yes, all paid plans come with a 14-day free trial. No credit card required.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Packages

