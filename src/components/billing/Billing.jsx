import { useState } from 'react'
import { CreditCard, Download, FileText, Calendar, CheckCircle, XCircle, Plus, Building, MapPin, Phone, Mail } from 'lucide-react'

const Billing = () => {
  const [activeTab, setActiveTab] = useState('overview') // overview, invoices, payment

  const currentPlan = {
    name: 'Pro',
    price: 29,
    billingCycle: 'monthly',
    nextBillingDate: '2024-12-26',
    status: 'active'
  }

  const paymentMethods = [
    {
      id: 1,
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      expiryMonth: 12,
      expiryYear: 2025,
      isDefault: true
    },
    {
      id: 2,
      type: 'card',
      last4: '8888',
      brand: 'Mastercard',
      expiryMonth: 6,
      expiryYear: 2026,
      isDefault: false
    }
  ]

  const invoices = [
    {
      id: 'INV-001',
      date: '2024-11-26',
      amount: 29.00,
      status: 'paid',
      plan: 'Pro Plan',
      period: 'Nov 26 - Dec 26, 2024'
    },
    {
      id: 'INV-002',
      date: '2024-10-26',
      amount: 29.00,
      status: 'paid',
      plan: 'Pro Plan',
      period: 'Oct 26 - Nov 26, 2024'
    },
    {
      id: 'INV-003',
      date: '2024-09-26',
      amount: 29.00,
      status: 'paid',
      plan: 'Pro Plan',
      period: 'Sep 26 - Oct 26, 2024'
    },
    {
      id: 'INV-004',
      date: '2024-08-26',
      amount: 29.00,
      status: 'paid',
      plan: 'Pro Plan',
      period: 'Aug 26 - Sep 26, 2024'
    }
  ]

  const billingHistory = [
    {
      id: 1,
      date: '2024-11-26',
      description: 'Pro Plan - Monthly Subscription',
      amount: 29.00,
      status: 'completed',
      type: 'subscription'
    },
    {
      id: 2,
      date: '2024-10-26',
      description: 'Pro Plan - Monthly Subscription',
      amount: 29.00,
      status: 'completed',
      type: 'subscription'
    },
    {
      id: 3,
      date: '2024-09-15',
      description: 'Upgrade to Pro Plan',
      amount: 29.00,
      status: 'completed',
      type: 'upgrade'
    }
  ]

  const tabs = [
    { id: 'overview', label: 'Overview', icon: CreditCard },
    { id: 'invoices', label: 'Invoices', icon: FileText },
    { id: 'payment', label: 'Payment Methods', icon: CreditCard }
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Billing & Subscription</h1>
        <p className="text-gray-600">Manage your subscription and billing information</p>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <div className="flex gap-4">
          {tabs.map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Current Plan Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Current Plan</h2>
                <p className="text-sm text-gray-600">Manage your subscription</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                currentPlan.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
              }`}>
                {currentPlan.status.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Plan</div>
                <div className="text-2xl font-bold text-gray-800">{currentPlan.name}</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Amount</div>
                <div className="text-2xl font-bold text-gray-800">${currentPlan.price}</div>
                <div className="text-xs text-gray-500">per month</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Next Billing</div>
                <div className="text-lg font-semibold text-gray-800">
                  {new Date(currentPlan.nextBillingDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium">
                Upgrade Plan
              </button>
              <button className="px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
                Cancel Subscription
              </button>
            </div>
          </div>

          {/* Billing History */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Billing History</h2>
            <div className="space-y-3">
              {billingHistory.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      item.status === 'completed' ? 'bg-green-100' : 'bg-gray-100'
                    }`}>
                      {item.status === 'completed' ? (
                        <CheckCircle className="text-green-600" size={20} />
                      ) : (
                        <XCircle className="text-gray-400" size={20} />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{item.description}</div>
                      <div className="text-sm text-gray-500">
                        {new Date(item.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-800">${item.amount.toFixed(2)}</div>
                    <div className="text-xs text-gray-500 capitalize">{item.type}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Billing Address */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Billing Address</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Building className="text-gray-400 mt-1" size={18} />
                <div>
                  <div className="font-medium text-gray-800">Task 21 Inc.</div>
                  <div className="text-sm text-gray-600">123 Business Street</div>
                  <div className="text-sm text-gray-600">New York, NY 10001</div>
                  <div className="text-sm text-gray-600">United States</div>
                </div>
              </div>
              <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                Update Billing Address
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoices Tab */}
      {activeTab === 'invoices' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Invoices</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium">
              <Download size={18} />
              Export All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Invoice ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Plan</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Period</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <span className="font-medium text-gray-800">{invoice.id}</span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      {new Date(invoice.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="py-3 px-4 text-gray-600">{invoice.plan}</td>
                    <td className="py-3 px-4 text-gray-600 text-sm">{invoice.period}</td>
                    <td className="py-3 px-4 text-right font-semibold text-gray-800">
                      ${invoice.amount.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        invoice.status === 'paid'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {invoice.status === 'paid' ? (
                          <>
                            <CheckCircle size={12} />
                            Paid
                          </>
                        ) : (
                          <>
                            <XCircle size={12} />
                            Pending
                          </>
                        )}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button className="text-primary-600 hover:text-primary-700 flex items-center gap-1 mx-auto">
                        <Download size={16} />
                        <span className="text-sm">Download</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Payment Methods Tab */}
      {activeTab === 'payment' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Payment Methods</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium">
                <Plus size={18} />
                Add Payment Method
              </button>
            </div>

            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`flex items-center justify-between p-4 border-2 rounded-lg transition-all ${
                    method.isDefault
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <CreditCard className="text-gray-600" size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-800">{method.brand}</span>
                        <span className="text-gray-600">•••• {method.last4}</span>
                        {method.isDefault && (
                          <span className="px-2 py-0.5 bg-primary-100 text-primary-700 rounded text-xs font-medium">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-500">
                        Expires {method.expiryMonth}/{method.expiryYear}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!method.isDefault && (
                      <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50">
                        Set as Default
                      </button>
                    )}
                    <button className="px-3 py-1 text-sm text-red-600 hover:text-red-700 border border-red-300 rounded-lg hover:bg-red-50">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Security Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle className="text-white" size={14} />
              </div>
              <div>
                <h3 className="font-medium text-blue-800 mb-1">Secure Payment Processing</h3>
                <p className="text-sm text-blue-700">
                  All payment information is encrypted and securely stored. We never store your full credit card number.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Billing

