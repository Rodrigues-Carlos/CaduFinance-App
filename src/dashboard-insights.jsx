import React from "react";

const format = value => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value || 0);
const currentMonth = () => new Date().toISOString().slice(0, 7);
const monthLabel = (value, offset = 0) => {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", { month: "long" }).format(new Date(year, month - 1 + offset, 1));
};
const monthDiff = (from, to = currentMonth()) => {
  const [fromYear, fromMonth] = from.split("-").map(Number);
  const [toYear, toMonth] = to.split("-").map(Number);
  return (toYear - fromYear) * 12 + toMonth - fromMonth;
};
const addMonths = (value, offset) => {
  const [year, month] = value.split("-").map(Number);
  const date = new Date(year, month - 1 + offset, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};
const installmentInfo = (purchase, month = currentMonth()) => {
  if (purchase.recurring) return { current: 0, remaining: null, active: monthDiff(purchase.startMonth, month) >= 0, amount: purchase.amount };
  const current = Math.max(0, Math.min(purchase.total, monthDiff(purchase.startMonth, month) + 1));
  return { current, remaining: Math.max(0, purchase.total - current), active: current > 0 && current <= purchase.total, amount: purchase.amount / purchase.total };
};
const monthlyTotal = (purchases, month = currentMonth()) => purchases.reduce((sum, purchase) => {
  const info = installmentInfo(purchase, month);
  return sum + (info.active ? info.amount : 0);
}, 0);

export function purchaseStatus(purchase) {
  const info = installmentInfo(purchase);
  if (purchase.recurring) return { tone: "recurring", label: "● Recorrente" };
  if (info.remaining === 0) return { tone: "last", label: "● Última parcela" };
  if (info.remaining <= 2) return { tone: "ending", label: `● Libera em ${monthLabel(purchase.startMonth, purchase.total - 1)}` };
  return { tone: "progress", label: `● Faltam ${info.remaining} parcelas` };
}

function nextRelief(purchases) {
  return purchases
    .filter(purchase => !purchase.recurring)
    .map(purchase => ({ purchase, endMonth: addMonths(purchase.startMonth, purchase.total - 1), amount: purchase.amount / purchase.total }))
    .filter(item => monthDiff(currentMonth(), item.endMonth) >= 0)
    .sort((a, b) => a.endMonth.localeCompare(b.endMonth))[0];
}

export function DashboardInsights({ purchases }) {
  const month = currentMonth();
  const committed = monthlyTotal(purchases, month);
  const active = purchases.filter(purchase => installmentInfo(purchase, month).active);
  const recurring = active.filter(purchase => purchase.recurring);
  const relief = nextRelief(purchases);
  const endingSoon = purchases.filter(purchase => !purchase.recurring && monthDiff(month, addMonths(purchase.startMonth, purchase.total - 1)) >= 0 && monthDiff(month, addMonths(purchase.startMonth, purchase.total - 1)) <= 2);
  const salary = Number(localStorage.getItem("cadu-finance-salary")) || 0;
  const potential = Math.max(0, salary - committed);
  const futureMonths = [0, 1, 2].map(offset => ({ month: addMonths(month, offset), total: monthlyTotal(purchases, addMonths(month, offset)) }));
  const banner = endingSoon.length
    ? `Você possui ${endingSoon.length} ${endingSoon.length === 1 ? "parcela liberando" : "parcelas liberando"} nos próximos 60 dias.`
    : relief
      ? `Em ${monthLabel(relief.endMonth)} sua fatura libera ${format(relief.amount)}/mês.`
      : committed
        ? `Você possui ${format(committed)} comprometidos este mês.`
        : "Cadastre um gasto para acompanhar seus compromissos futuros.";

  return <>
    <section className="metrics commitment-metrics">
      <article className="metric-card commitment-card"><div className="metric-top"><span className="metric-icon expense">◒</span><span className="metric-label">Comprometido este mês</span></div><strong>{format(committed)}</strong><div className="metric-bottom"><span className="muted">{active.length} compras ativas · {recurring.length} recorrentes</span></div></article>
      <article className="metric-card commitment-card"><div className="metric-top"><span className="metric-icon income">↓</span><span className="metric-label">Próximo alívio</span></div><strong className="insight-value">{relief ? format(relief.amount) + "/mês" : "—"}</strong><div className="metric-bottom"><span className="muted">{relief ? `Em ${monthLabel(relief.endMonth)} você libera esse valor.` : "Nenhuma parcela libera em breve."}</span></div></article>
      <article className="metric-card commitment-card"><div className="metric-top"><span className="metric-icon balance">↗</span><span className="metric-label">Potencial de aporte</span></div><strong className="insight-value">{salary ? format(potential) : "—"}</strong><div className="metric-bottom"><span className="muted">{salary ? "Renda menos compromissos do mês." : "Cadastre sua renda para visualizar."}</span></div></article>
    </section>
    <section className="commitment-banner panel"><span className="banner-icon">✦</span><div><p className="eyebrow">VISÃO DO SEU FUTURO FINANCEIRO</p><h2>{banner}</h2><p>Quanto mais parcelas forem liberadas, maior será sua margem para investir.</p></div></section>
    <section className="dashboard-lower">
      <article className="panel mini-timeline"><div className="panel-title"><div><h2>Próximas faturas</h2><p>Seu compromisso diminui conforme as parcelas são liberadas.</p></div></div><div className="mini-timeline-list">{futureMonths.map((item, index) => <div key={item.month} className={index === 0 ? "current-month" : ""}><span>{monthLabel(item.month).slice(0, 3)}</span><b>{format(item.total)}</b>{index < futureMonths.length - 1 && <i>↓</i>}</div>)}</div></article>
      <article className="panel dashboard-guidance"><h2>O que observar agora</h2><p>Priorize gastos que liberam parcelas nos próximos meses para aumentar seu potencial de aporte.</p></article>
    </section>
  </>;
}
