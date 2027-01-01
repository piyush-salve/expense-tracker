import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { useMemo } from 'react';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { buildChartData, formatCompactCurrency, formatCurrency } from '../utils.js';
import EmptyState from './EmptyState.jsx';

// Chart.js is tree-shakeable: register only what we use.
ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
);

const getPalette = (isDark) => ({
  text: isDark ? '#cbd5e1' : '#475569',
  grid: isDark ? 'rgba(148, 163, 184, 0.15)' : 'rgba(100, 116, 139, 0.15)',
  surface: isDark ? '#0f172a' : '#ffffff',
  accent: isDark ? '#818cf8' : '#4f46e5',
});

// Options shared by the bar and line charts (both use x/y axes).
const getAxisOptions = (palette) => ({
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: { grid: { display: false }, ticks: { color: palette.text, maxTicksLimit: 8 } },
    y: {
      grid: { color: palette.grid },
      ticks: { color: palette.text, callback: (value) => formatCompactCurrency(value) },
    },
  },
  plugins: {
    legend: { labels: { color: palette.text, usePointStyle: true } },
    tooltip: {
      callbacks: {
        label: (context) => `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`,
      },
    },
  },
});

function ChartCard({ title, description, hasData, emptyText, className = '', delay, children }) {
  return (
    <article
      className={`card animate-fade-up p-4 sm:p-5 ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400">{description}</p>
      <div className="relative mt-4 h-64">
        {hasData ? (
          children
        ) : (
          <EmptyState compact icon="📊" title="No data yet" description={emptyText} />
        )}
      </div>
    </article>
  );
}

export default function ChartsPanel({ transactions, monthlySource, isDark }) {
  const charts = useMemo(
    () => buildChartData(transactions, monthlySource),
    [transactions, monthlySource],
  );
  const palette = useMemo(() => getPalette(isDark), [isDark]);
  const axisOptions = useMemo(() => getAxisOptions(palette), [palette]);

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: {
      legend: { position: 'bottom', labels: { color: palette.text, usePointStyle: true } },
      tooltip: {
        callbacks: { label: (context) => `${context.label}: ${formatCurrency(context.parsed)}` },
      },
    },
  };

  const lineOptions = {
    ...axisOptions,
    plugins: { ...axisOptions.plugins, legend: { display: false } },
  };

  const { category, monthly, balance } = charts;

  return (
    <section aria-labelledby="charts-heading" className="space-y-4">
      <h2 id="charts-heading" className="sr-only">
        Charts
      </h2>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
        <ChartCard
          title="Expenses by category"
          description="Where your money goes"
          hasData={category.hasData}
          emptyText="Add an expense to see the breakdown."
          delay={300}
        >
          <Doughnut
            role="img"
            aria-label="Doughnut chart of expenses by category"
            options={doughnutOptions}
            data={{
              labels: category.labels,
              datasets: [
                {
                  data: category.values,
                  backgroundColor: category.colors,
                  borderColor: palette.surface,
                  borderWidth: 2,
                },
              ],
            }}
          />
        </ChartCard>

        <ChartCard
          title="Income vs expense"
          description="Last 6 months"
          hasData={monthly.hasData}
          emptyText="Add transactions from the last 6 months to compare."
          delay={360}
        >
          <Bar
            role="img"
            aria-label="Bar chart of monthly income versus expense for the last 6 months"
            options={axisOptions}
            data={{
              labels: monthly.labels,
              datasets: [
                { label: 'Income', data: monthly.income, backgroundColor: '#10b981', borderRadius: 6 },
                { label: 'Expense', data: monthly.expense, backgroundColor: '#f43f5e', borderRadius: 6 },
              ],
            }}
          />
        </ChartCard>

        <ChartCard
          title="Balance over time"
          description="Cumulative balance of the transactions shown"
          hasData={balance.hasData}
          emptyText="Add a transaction to see your balance trend."
          className="md:col-span-2 lg:col-span-1"
          delay={420}
        >
          <Line
            role="img"
            aria-label="Line chart of cumulative balance over time"
            options={lineOptions}
            data={{
              labels: balance.labels,
              datasets: [
                {
                  label: 'Balance',
                  data: balance.values,
                  borderColor: palette.accent,
                  backgroundColor: isDark ? 'rgba(129, 140, 248, 0.15)' : 'rgba(79, 70, 229, 0.12)',
                  fill: true,
                  tension: 0.3,
                  pointRadius: 3,
                },
              ],
            }}
          />
        </ChartCard>
      </div>
    </section>
  );
}
