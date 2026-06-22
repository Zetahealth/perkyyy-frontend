/* ======================================================
   REVENUE MODELS (POST / PUT)
====================================================== */

/* ---------- REVENUE SUMMARY ---------- */
export const RevenueSummaryModel = {
  gross_revenue: 0,
  net_revenue: 0,
  refunds: 0,
  transactions: 0,
  date: "",
};

export const buildRevenueSummaryPayload = (form) => ({
  revenue_summary: {
    gross_revenue: Number(form.gross_revenue),
    net_revenue: Number(form.net_revenue),
    refunds: Number(form.refunds),
    transactions: Number(form.transactions),
    date: form.date,
  },
});

/* ---------- REVENUE TREND ---------- */
export const RevenueTrendModel = {
  period: "",
  gross_amount: 0,
  net_amount: 0,
};

export const buildRevenueTrendPayload = (form) => ({
  revenue_trend: {
    period: form.period,
    gross_amount: Number(form.gross_amount),
    net_amount: Number(form.net_amount),
  },
});

/* ---------- REVENUE BREAKDOWN ---------- */
export const RevenueBreakdownModel = {
  source: "",
  amount: 0,
};

export const buildRevenueBreakdownPayload = (form) => ({
  revenue_breakdown: {
    source: form.source,
    amount: Number(form.amount),
  },
});

/* ---------- SETTLEMENT ---------- */
export const SettlementModel = {
  settlement_id: "",
  merchant_name: "",
  amount: 0,
  method: "",
  status: "",
  date: "",
};

export const buildSettlementPayload = (form) => ({
  settlement: {
    settlement_id: form.settlement_id,
    merchant_name: form.merchant_name,
    amount: Number(form.amount),
    method: form.method,
    status: form.status,
    date: form.date,
  },
});

/* ---------- MERCHANT REVENUE ---------- */
export const MerchantRevenueModel = {
  merchant_name: "",
  revenue: 0,
  transactions: 0,
  avg_ticket: 0,
};

export const buildMerchantRevenuePayload = (form) => ({
  merchant_revenue: {
    merchant_name: form.merchant_name,
    revenue: Number(form.revenue),
    transactions: Number(form.transactions),
    avg_ticket:
      form.avg_ticket ??
      Math.round(Number(form.revenue) / Number(form.transactions || 1)),
  },
});

/* ---------- REVENUE TRANSACTION ---------- */
export const RevenueTransactionModel = {
  reference: "",
  amount: 0,
  status: "",
  transaction_date: "",
};

export const buildRevenueTransactionPayload = (form) => ({
  revenue_transaction: {
    reference: form.reference,
    amount: Number(form.amount),
    status: form.status,
    transaction_date: form.transaction_date,
  },
});

/* ======================================================
   DELETE CONFIRM MODEL (COMMON)
====================================================== */
export const DeleteConfirmModel = {
  id: null,
  title: "",
  message: "",
  confirmText: "Delete",
};
