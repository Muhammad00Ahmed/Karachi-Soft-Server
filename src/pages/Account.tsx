import { useState } from "react";
import {
  Globe,
  Server,
  Shield,
  Package,
  User,
  CreditCard,
  FileText,
} from "lucide-react";

interface AccountProps {
  onNavigate: (page: string) => void;
}

export default function Account({ onNavigate }: AccountProps) {
  const [activeTab, setActiveTab] = useState<
    "domains" | "hosting" | "orders" | "profile"
  >("domains");

  const mockDomains = [
    {
      id: "1",
      name: "example.com",
      status: "Active",
      expiresAt: "2026-01-15",
      autoRenew: true,
    },
    {
      id: "2",
      name: "mybusiness.pk",
      status: "Active",
      expiresAt: "2025-11-20",
      autoRenew: false,
    },
  ];

  const mockHosting = [
    {
      id: "1",
      plan: "Business Hosting",
      domain: "example.com",
      status: "Active",
      renewsAt: "2025-12-01",
    },
  ];

  const mockOrders = [
    {
      id: "1",
      date: "2025-01-10",
      items: "example.com Domain + Business Hosting",
      amount: 125.98,
      status: "Completed",
    },
    {
      id: "2",
      date: "2024-11-15",
      items: "mybusiness.pk Domain",
      amount: 12.99,
      status: "Completed",
    },
  ];

  const tabs = [
    { id: "domains" as const, label: "My Domains", icon: Globe },
    { id: "hosting" as const, label: "Hosting & Services", icon: Server },
    { id: "orders" as const, label: "Order History", icon: FileText },
    { id: "profile" as const, label: "Profile Settings", icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#00BFA6] to-[#009688] text-white py-14 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <h1 className="text-3xl font-bold mb-2 tracking-tight">
            My Account
          </h1>
          <p className="text-white/90 text-sm sm:text-base">
            Manage your domains, hosting, and services with ease
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { icon: Globe, label: "Domains", value: mockDomains.length },
            { icon: Server, label: "Active Services", value: mockHosting.length },
            { icon: Package, label: "Total Orders", value: mockOrders.length },
            { icon: Shield, label: "Account Status", value: "Active" },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#00BFA6] to-[#009688] rounded-xl flex items-center justify-center shadow-md">
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                  <p className="text-sm text-gray-600">{card.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1 bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-6 py-4 border-b border-gray-200 text-left text-sm sm:text-base transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </aside>

          {/* Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Domains */}
            {activeTab === "domains" && (
              <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
                  <h2 className="text-2xl font-bold text-gray-900">
                    My Domains
                  </h2>
                  <button
                    onClick={() => onNavigate("domains")}
                    className="bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white px-5 py-2 rounded-lg font-semibold hover:shadow-lg transition-all text-sm"
                  >
                    + Register New Domain
                  </button>
                </div>

                <div className="space-y-4">
                  {mockDomains.map((domain) => (
                    <div
                      key={domain.id}
                      className="border border-gray-200 rounded-xl p-5 hover:border-[#00BFA6] transition-all bg-white"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Globe className="w-6 h-6 text-[#00BFA6]" />
                          <h3 className="text-lg font-bold text-gray-900">
                            {domain.name}
                          </h3>
                        </div>
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {domain.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Expires</p>
                          <p className="font-semibold text-gray-900">
                            {domain.expiresAt}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Auto-Renew</p>
                          <p className="font-semibold text-gray-900">
                            {domain.autoRenew ? "Enabled" : "Disabled"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-3">
                        <button className="text-sm text-[#00BFA6] font-medium hover:underline">
                          Manage DNS
                        </button>
                        <button className="text-sm text-[#00BFA6] font-medium hover:underline">
                          Transfer
                        </button>
                        <button className="text-sm text-[#00BFA6] font-medium hover:underline">
                          Renew
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hosting */}
            {activeTab === "hosting" && (
              <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Hosting & Services
                  </h2>
                  <button
                    onClick={() => onNavigate("hosting")}
                    className="bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white px-5 py-2 rounded-lg font-semibold hover:shadow-lg transition-all text-sm"
                  >
                    + Add Service
                  </button>
                </div>

                <div className="space-y-4">
                  {mockHosting.map((service) => (
                    <div
                      key={service.id}
                      className="border border-gray-200 rounded-xl p-5 hover:border-[#00BFA6] transition-all bg-white"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Server className="w-6 h-6 text-[#00BFA6]" />
                          <div>
                            <h3 className="text-lg font-bold text-gray-900">
                              {service.plan}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {service.domain}
                            </p>
                          </div>
                        </div>
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {service.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">Renews on</p>
                      <p className="font-semibold text-gray-900 mb-4">
                        {service.renewsAt}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <button className="text-sm text-[#00BFA6] font-medium hover:underline">
                          Manage Hosting
                        </button>
                        <button className="text-sm text-[#00BFA6] font-medium hover:underline">
                          Upgrade Plan
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Orders */}
            {activeTab === "orders" && (
              <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Order History
                </h2>
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-gray-200 rounded-xl p-5 hover:border-[#00BFA6] transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <CreditCard className="w-5 h-5 text-[#00BFA6]" />
                            <p className="font-semibold text-gray-900">
                              Order #{order.id}
                            </p>
                            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">
                              {order.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{order.items}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {order.date}
                          </p>
                        </div>
                        <p className="text-xl font-bold text-gray-900">
                          ${order.amount}
                        </p>
                      </div>
                      <button className="text-sm text-[#00BFA6] font-medium hover:underline">
                        View Invoice
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Profile */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Profile Settings
                </h2>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        defaultValue="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00BFA6] focus:ring-2 focus:ring-[#00BFA6]/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        defaultValue="john@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00BFA6] focus:ring-2 focus:ring-[#00BFA6]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        defaultValue="My Business"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00BFA6] focus:ring-2 focus:ring-[#00BFA6]/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        defaultValue="+92 300 1234567"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00BFA6] focus:ring-2 focus:ring-[#00BFA6]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
