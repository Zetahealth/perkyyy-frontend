import React from "react";
import {
    Plus,
    Edit,
    Settings,
    CheckCircle2,
    XCircle,
    Plug,
    Landmark,
    RefreshCw,
    Clock,
    Mail,
    Calendar,
    ShoppingBag,
    Store,
    Box,
    ShoppingCart,
    Code,
} from "lucide-react";
import { FaSquarePen } from "react-icons/fa6";

export default function GlobalTaxBilling() {
    return (
        <div className="min-h-screen px-8 py-4">

            {/* ================= PAGE HEADER ================= */}
            <div className="mb-4">

                <h1 className="text-4xl font-bold mb-2">
                    Global Tax, Billing & E-commerce Integrations
                </h1>

                <p className="text-gray-500 text-lg mb-6">
                    Manage platform-level tax jurisdictions, billing cycles, and e-commerce platform connectivity.
                </p>

                <div className="flex gap-3">
                    <button className="px-4 py-2 border border-gray-300 bg-white rounded-lg text-sm font-medium">
                        Export Logs
                    </button>
                    <button className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm font-medium shadow-sm">
                        Save Changes
                    </button>
                </div>

            </div>


            {/* ================= TAX JURISDICTIONS ================= */}
            <div className="mb-8">

                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">
                        Tax Jurisdictions
                    </h2>

                    <button className="flex items-center gap-2 bg-pink-50 text-pink-600 px-4 py-2 rounded-lg text-md font-medium hover:bg-pink-100 transition">
                        <Plus size={20} />
                        Add New Jurisdiction
                    </button>
                </div>


                {/* TABLE CARD */}
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

                    <table className="w-full text-md">

                        {/* TABLE HEADER */}
                        <thead className="bg-gray-50 text-gray-500">
                            <tr>
                                <th className="text-left px-6 py-4 font-medium">Country/Region</th>
                                <th className="text-left px-6 py-4 font-medium">Tax Type</th>
                                <th className="text-left px-6 py-4 font-medium">Rate (%)</th>
                                <th className="text-left px-6 py-4 font-medium">Effective Date</th>
                                <th className="text-left px-6 py-4 font-medium">Status</th>
                                <th className="text-left px-6 py-4 font-medium">Action</th>
                            </tr>
                        </thead>

                        {/* TABLE BODY */}
                        <tbody className="divide-y divide-gray-100">

                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4">United States</td>

                                <td className="px-6 py-4">
                                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-xs font-medium">
                                        Sales Tax
                                    </span>
                                </td>

                                <td className="px-6 py-4">8.25</td>

                                <td className="px-6 py-4 text-gray-600">
                                    2024-01-01
                                </td>

                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-green-600 text-sm">
                                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                        Active
                                    </div>
                                </td>

                                <td className="px-6 py-4">
                                    <button className="text-pink-600 font-medium hover:underline">
                                        Edit
                                    </button>
                                </td>
                            </tr>


                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4">United Kingdom</td>

                                <td className="px-6 py-4">
                                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-xs font-medium">
                                        VAT
                                    </span>
                                </td>

                                <td className="px-6 py-4">20.00</td>

                                <td className="px-6 py-4 text-gray-600">
                                    2023-06-15
                                </td>

                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-green-600 text-sm">
                                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                        Active
                                    </div>
                                </td>

                                <td className="px-6 py-4">
                                    <button className="text-pink-600 font-medium hover:underline">
                                        Edit
                                    </button>
                                </td>
                            </tr>

                        </tbody>
                    </table>

                </div>
            </div>



            {/* ================= BILLING CYCLE ================= */}

            <div className="mb-4">
                <h2 className="text-2xl font-bold mb-6">
                    Billing Cycle Management
                </h2>

                <div className="grid grid-cols-3 gap-6">

                    {/* Auto Renewal */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">

                        <div className="flex items-center gap-2 mb-4">
                            <RefreshCw size={18} className="text-pink-500" />
                            <p className="text-lg font-medium">Auto-Renewal Logic</p>
                        </div>

                        <p className="text-md text-gray-500 mb-2">
                            Attempt period (days)
                        </p>

                        <input
                            type="text"
                            defaultValue="3"
                            className="w-full bg-gray-150 rounded-lg px-3 py-2 text-md border border-gray-200"
                        />

                        <div className="mt-4 flex items-center gap-2 text-md">
                            <input type="checkbox" defaultChecked className="accent-pink-600" />
                            Retry failed payments automatically
                        </div>
                    </div>


                    {/* Grace Period */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">

                        <div className="flex items-center gap-2 mb-4">
                            <Clock size={18} className="text-pink-500" />
                            <p className="text-lg font-medium">Auto-Renewal Logic</p>
                        </div>

                        <p className="text-md text-gray-500 mb-2">
                            Extended access after failure (days)
                        </p>

                        <input
                            type="text"
                            defaultValue="7"
                            className="w-full bg-gray-150 rounded-lg px-3 py-2 text-md border border-gray-200"
                        />

                        <p className="text-sm text-gray-400 mt-4 italic">
                            * Service will be suspended after grace period
                        </p>
                    </div>


                    {/* Dunning Notifications */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">

                        <div className="flex items-center gap-2 mb-4">
                            <Mail size={18} className="text-pink-500" />
                            <p className="text-lg font-medium">Dunning Notifications</p>
                        </div>

                        <p className="text-md text-gray-500 mb-2">
                            Email trigger sequence
                        </p>

                        <select className="w-full bg-gray-150 rounded-lg px-3 py-2 text-md border border-gray-200">
                            <option>Immediate, Day 3, Day 7</option>
                        </select>

                        <button className="mt-4 flex text-pink-600 text-md items-center mt-4 font-medium hover:underline">
                            <FaSquarePen size={24} className="text-pink-500" />
                            Edit email templates
                        </button>
                    </div>

                </div>
            </div>


            {/* ================= BANKING & PAYOUT ================= */}
            <div className="mb-10">

                <h2 className="text-2xl font-semibold mb-1">
                    Banking & Payout Integrations
                </h2>

                <p className="text-gray-500 text-sm mb-6">
                    Configure corporate banking partners and automated payout schedules.
                </p>

                <div className="grid grid-cols-2 gap-6">

                    {/* HSBC */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-5 flex justify-between items-center">

                        <div className="flex gap-4 items-center">
                            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                <Landmark className="text-red-600" size={18} />
                            </div>

                            <div>
                                <p className="font-medium">HSBC Business</p>
                                <p className="text-xs text-gray-500">
                                    Corporate treasury and multi-currency payouts
                                </p>
                                <p className="text-xs text-green-600 mt-1">
                                    ● CONNECTED
                                </p>
                            </div>
                        </div>

                        <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium">
                            Configure
                        </button>
                    </div>


                    {/* JP Morgan */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-5 flex justify-between items-center">

                        <div className="flex gap-4 items-center">
                            <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                                <Landmark className="text-pink-600" size={18} />
                            </div>

                            <div>
                                <p className="font-medium">JP Morgan Chase</p>
                                <p className="text-xs text-gray-500">
                                    Commercial banking and liquidity management
                                </p>
                                <p className="text-xs text-gray-400 mt-1">
                                    ● DISCONNECTED
                                </p>
                            </div>
                        </div>

                        <button className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm font-medium">
                            Configure
                        </button>
                    </div>


                    {/* Standard Chartered */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-5 flex justify-between items-center">

                        <div className="flex gap-4 items-center">
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <Landmark className="text-green-600" size={18} />
                            </div>

                            <div>
                                <p className="font-medium">Standard Chartered</p>
                                <p className="text-xs text-gray-500">
                                    Cross-border settlements and trade finance
                                </p>
                                <p className="text-xs text-gray-400 mt-1">
                                    ● DISCONNECTED
                                </p>
                            </div>
                        </div>

                        <button className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm font-medium">
                            Configure
                        </button>
                    </div>


                    {/* Custom API */}
                    <div className="border-2 border-dashed border-gray-300 rounded-2xl p-5 flex justify-between items-center bg-gray-50">

                        <div className="flex gap-4 items-center">
                            <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                                <Plug size={18} />
                            </div>

                            <div>
                                <p className="font-medium">Custom API / Webhook</p>
                                <p className="text-xs text-gray-500">
                                    Integrate with local or niche banking providers
                                </p>
                            </div>
                        </div>

                        <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium">
                            Add Integration
                        </button>
                    </div>

                </div>
            </div>


            {/* ================= GLOBAL PAYOUT FREQUENCY ================= */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 flex justify-between items-center">

                <div>
                    <p className="flex gap-1 text-2xl items-center font-semibold mb-2">
                        <Calendar size={24} />
                        Global Payout Frequency
                    </p>
                    <p className="text-md text-gray-500">
                        Set the default automated transfer schedule for cleared funds across all banks.
                    </p>
                </div>

                <div className="bg-gray-100 rounded-lg p-3 flex gap-1">
                    <button className="px-8 py-1 bg-white rounded-md text-xl font-medium shadow">
                        Daily
                    </button>
                    <button className="px-8 py-1 text-xl text-gray-500">
                        Weekly
                    </button>
                    <button className="px-8 py-1 text-xl text-gray-500">
                        Monthly
                    </button>
                </div>

            </div>


            {/* ================= E-COMMERCE PLATFORM INTEGRATIONS ================= */}
            <div className="mb-12">

                <h2 className="text-2xl font-semibold mb-1">
                    E-commerce Platform Integrations
                </h2>

                <p className="text-gray-500 text-sm mb-6">
                    Connect and sync with your storefronts to automate order processing and rewards.
                </p>

                <div className="grid grid-cols-2 gap-6">

                    {/* Shopify */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex justify-between items-center">

                        <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                <ShoppingBag size={20} className="text-green-600" />
                            </div>

                            <div>
                                <p className="font-medium">Shopify</p>
                                <p className="text-xs text-gray-500">
                                    Sync orders and reward points automatically
                                </p>
                                <p className="text-xs text-green-600 mt-1 font-medium">
                                    ● CONNECTED
                                </p>
                            </div>
                        </div>

                        <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium">
                            Configure
                        </button>
                    </div>


                    {/* WooCommerce */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex justify-between items-center">

                        <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                                <Store size={20} className="text-purple-600" />
                            </div>

                            <div>
                                <p className="font-medium">WooCommerce</p>
                                <p className="text-xs text-gray-500">
                                    Enable deep integration with your WP store
                                </p>
                                <p className="text-xs text-gray-400 mt-1 font-medium">
                                    ● DISCONNECTED
                                </p>
                            </div>
                        </div>

                        <button className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm font-medium">
                            Configure
                        </button>
                    </div>


                    {/* Magento */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex justify-between items-center">

                        <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                                <Box size={20} className="text-orange-600" />
                            </div>

                            <div>
                                <p className="font-medium">Magento</p>
                                <p className="text-xs text-gray-500">
                                    Enterprise-grade inventory and tax sync
                                </p>
                                <p className="text-xs text-gray-400 mt-1 font-medium">
                                    ● DISCONNECTED
                                </p>
                            </div>
                        </div>

                        <button className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm font-medium">
                            Configure
                        </button>
                    </div>


                    {/* BigCommerce */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex justify-between items-center">

                        <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                                <ShoppingCart size={20} className="text-pink-600" />
                            </div>

                            <div>
                                <p className="font-medium">BigCommerce</p>
                                <p className="text-xs text-gray-500">
                                    Direct headless API connectivity
                                </p>
                                <p className="text-xs text-gray-400 mt-1 font-medium">
                                    ● DISCONNECTED
                                </p>
                            </div>
                        </div>

                        <button className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm font-medium">
                            Configure
                        </button>
                    </div>

                </div>


                {/* Universal JS Snippet */}
                <div className="mt-6 border-2 border-dashed border-gray-300 rounded-2xl p-6 flex justify-between items-center bg-gray-50">

                    <div className="flex gap-4 items-center">
                        <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
                            <Code size={20} />
                        </div>

                        <div>
                            <p className="font-medium">Universal JS Snippet</p>
                            <p className="text-xs text-gray-500">
                                Custom integration for any website or proprietary CMS
                            </p>
                        </div>
                    </div>

                    <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium">
                        View Code
                    </button>
                </div>

            </div>

            <div className="rounded-lg border-b border-wite mb-8 "></div>
            {/* ================= SYSTEM CURRENCY ================= */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-10">

                <h2 className="text-2xl font-semibold mb-1">
                    System Currency
                </h2>

                <p className="text-gray-500 text-md mb-6">
                    Set the primary currency for all platform transactions and reporting.
                    <br />
                    Changing this will not convert existing historical data.
                </p>

                <div className="w-96">
                    <select className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-md">
                        <option>USD - United States Dollar ($)</option>
                    </select>
                </div>

            </div>


        </div>
    );
}
