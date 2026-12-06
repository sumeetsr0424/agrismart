import { useState, useMemo } from 'react';
import { IndianRupee } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { BarChart } from '../components/Charts';
import { calculateFarmProfit } from '../utils/calculations';
import { formatCurrencyINR } from '../utils/formatters';

export function ProfitCalculatorPage() {
  const [form, setForm] = useState({
    landArea: '2',
    crop: 'Tomato',
    seedCost: '6500',
    fertilizerCost: '9000',
    pesticideCost: '4500',
    labourCost: '16000',
    irrigationCost: '3500',
    transportCost: '4000',
    expectedProduction: '120',
    sellingPrice: '950',
  });

  const profit = useMemo(() => {
    return calculateFarmProfit({
      areaAcres: form.landArea,
      seedCost: form.seedCost,
      fertilizerCost: form.fertilizerCost,
      pesticideCost: form.pesticideCost,
      labourCost: form.labourCost,
      irrigationCost: form.irrigationCost,
      transportCost: form.transportCost,
      expectedYieldQuintals: form.expectedProduction,
      sellingPricePerQuintal: form.sellingPrice,
    });
  }, [form]);

  const chartData = [
    { label: 'Seeds', value: profit.expenses.seed },
    { label: 'Fertilizer', value: profit.expenses.fertilizer },
    { label: 'Protection', value: profit.expenses.pesticide },
    { label: 'Labour', value: profit.expenses.labour },
    { label: 'Irrigation', value: profit.expenses.irrigation },
    { label: 'Transport', value: profit.expenses.transport },
  ];

  const isPositive = profit.estimatedProfit >= 0;

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-success">FINANCIAL PLANNING TOOL</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>Farm Profit Calculator</h1>
          <p className="page-subtitle">
            Estimate total investment, revenue, profit per acre, and break-even selling price from your own input numbers.
          </p>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 14 }}>Enter Farm Expenses & Expected Yield</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Crop Name</label>
              <input className="form-input" value={form.crop} onChange={(e) => setForm({ ...form, crop: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Land Area (Acres)</label>
              <input type="number" min="0.1" step="0.1" className="form-input" value={form.landArea} onChange={(e) => setForm({ ...form, landArea: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Seed Expenses (₹)</label>
              <input type="number" min="0" className="form-input" value={form.seedCost} onChange={(e) => setForm({ ...form, seedCost: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Fertilizer Expenses (₹)</label>
              <input type="number" min="0" className="form-input" value={form.fertilizerCost} onChange={(e) => setForm({ ...form, fertilizerCost: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Crop Protection Expenses (₹)</label>
              <input type="number" min="0" className="form-input" value={form.pesticideCost} onChange={(e) => setForm({ ...form, pesticideCost: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Labour Expenses (₹)</label>
              <input type="number" min="0" className="form-input" value={form.labourCost} onChange={(e) => setForm({ ...form, labourCost: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Irrigation Expenses (₹)</label>
              <input type="number" min="0" className="form-input" value={form.irrigationCost} onChange={(e) => setForm({ ...form, irrigationCost: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Transport Expenses (₹)</label>
              <input type="number" min="0" className="form-input" value={form.transportCost} onChange={(e) => setForm({ ...form, transportCost: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Expected Production (Quintals)</label>
              <input type="number" min="0" step="any" className="form-input" value={form.expectedProduction} onChange={(e) => setForm({ ...form, expectedProduction: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Expected Selling Price (₹ / Quintal)</label>
              <input type="number" min="0" step="any" className="form-input" value={form.sellingPrice} onChange={(e) => setForm({ ...form, sellingPrice: e.target.value })} />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card card-dark">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <IndianRupee size={20} color="#D7F36A" />
              <h2 style={{ fontSize: '1.2rem' }}>Financial Summary — {form.crop}</h2>
            </div>

            <div className="grid grid-2" style={{ gap: 12 }}>
              <div style={{ padding: 14, borderRadius: 12, background: 'rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '0.78rem', color: '#A5B9A4' }}>Total Investment</div>
                <strong style={{ fontSize: '1.35rem' }}>{formatCurrencyINR(profit.totalInvestment)}</strong>
              </div>
              <div style={{ padding: 14, borderRadius: 12, background: 'rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '0.78rem', color: '#A5B9A4' }}>Expected Revenue</div>
                <strong style={{ fontSize: '1.35rem' }}>{formatCurrencyINR(profit.expectedRevenue)}</strong>
              </div>
              <div style={{ padding: 14, borderRadius: 12, background: isPositive ? 'rgba(215,243,106,0.18)' : 'rgba(254,226,226,0.18)' }}>
                <div style={{ fontSize: '0.78rem', color: isPositive ? '#D7F36A' : '#FCA5A5' }}>Estimated Net Profit</div>
                <strong style={{ fontSize: '1.45rem', color: isPositive ? '#D7F36A' : '#FCA5A5' }}>
                  {formatCurrencyINR(profit.estimatedProfit)}
                </strong>
              </div>
              <div style={{ padding: 14, borderRadius: 12, background: 'rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '0.78rem', color: '#A5B9A4' }}>Profit per Acre</div>
                <strong style={{ fontSize: '1.35rem' }}>{formatCurrencyINR(profit.profitPerAcre)}</strong>
              </div>
            </div>

            <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: 'rgba(0,0,0,0.2)', fontSize: '0.88rem' }}>
              <strong>Break-even Selling Price:</strong>{' '}
              <span style={{ color: '#D7F36A', fontWeight: 700 }}>{formatCurrencyINR(profit.breakEvenPrice)} / Quintal</span>
            </div>
          </div>

          <div className="card">
            <h3 className="card-title" style={{ marginBottom: 8 }}>Expense Breakdown Chart (₹)</h3>
            <BarChart data={chartData} unit="₹" barColor="#183D32" />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
