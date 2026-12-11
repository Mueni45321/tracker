import { useState, useEffect } from 'react';

export default function Savings({ totalIncome = 0, savings, setSavings }) {
  const [ruleType, setRuleType] = useState(savings?.ruleType || '80/20');
  const [customAmount, setCustomAmount] = useState(savings?.monthlyTarget || 0);
  const [amountSaved, setAmountSaved] = useState(savings?.amountSaved || 0);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    if (savings) {
      setRuleType(savings.ruleType || '80/20');
      setCustomAmount(savings.monthlyTarget || 0);
      setAmountSaved(savings.amountSaved || 0);
    }
  }, [savings]);

  const target = ruleType === 'custom' ? Number(customAmount) : totalIncome * 0.2;
  const percent = target > 0 ? Math.min((Number(amountSaved) / target) * 100, 100) : 0;
  const belowTarget = Number(amountSaved) < target;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavings({
      ruleType,
      monthlyTarget: Number(customAmount),
      amountSaved: Number(amountSaved),
    });
    setSavedBanner(true);
  };

  return (
    <div>
      <h2 className="fw-bold mb-1">Savings Rules & Goals</h2>
      <p className="text-muted small mb-4">Choose your rule, set custom savings from income, and update your Dashboard</p>

      {savedBanner && (
        <div className="alert alert-success border-0 shadow-sm">
          Savings updated! Your Dashboard target is now <strong>KES {Number(target).toLocaleString()}</strong>.
        </div>
      )}

      {totalIncome > 0 && (
        <div className={`alert ${belowTarget ? 'alert-warning' : 'alert-success'} border-0 shadow-sm mb-4`}>
          <strong>Motivation Coach:</strong>{' '}
          {belowTarget
            ? `This month you saved KES ${(target - Number(amountSaved)).toLocaleString()} lower than your ${ruleType} target.`
            : `Great job! You met your ${ruleType} target of KES ${target.toLocaleString()}!`}
        </div>
      )}

      <div className="card border-0 shadow-sm p-4" style={{ maxWidth: '580px' }}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Allocation Rule</label>
            <select className="form-select" value={ruleType} onChange={(e) => setRuleType(e.target.value)}>
              <option value="80/20">80/20 Rule (20% Savings)</option>
              <option value="70/20">70/20 Rule (20% Savings)</option>
              <option value="60/30/20">60/30/20 Rule (20% Savings)</option>
              <option value="custom">Custom Amount from Income</option>
            </select>
          </div>

          {ruleType === 'custom' && (
            <div className="mb-3">
              <label className="form-label fw-semibold">Custom Target Savings (KES)</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                required
              />
            </div>
          )}

          <div className="mb-4">
            <label className="form-label fw-semibold">Amount Saved So Far (KES)</label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              value={amountSaved}
              onChange={(e) => setAmountSaved(e.target.value)}
              required
            />
          </div>

          <div className="progress mb-2" style={{ height: '12px' }}>
            <div className="progress-bar bg-success" style={{ width: `${percent}%` }}></div>
          </div>
          <div className="small text-muted mb-4">
            Saved KES {Number(amountSaved).toLocaleString()} of KES {Number(target).toLocaleString()} ({Math.round(percent)}%)
          </div>

          <button type="submit" className="btn btn-emerald fw-semibold">Save & Update Dashboard</button>
        </form>
      </div>
    </div>
  );
}
