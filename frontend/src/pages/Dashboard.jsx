import { Link } from 'react-router-dom';

export default function Dashboard({
  user,
  totalIncome = 0,
  totalExpenses = 0,
  targetSavings = 0,
  actualSaved = 0,
  availableBalance = 0,
  savingsRule = '80/20',
  recentIncomes = [],
  recentExpenses = [],
  allExpenses = [],
}) {
  const safeRecentIncomes = Array.isArray(recentIncomes) ? recentIncomes : [];
  const safeRecentExpenses = Array.isArray(recentExpenses) ? recentExpenses : [];
  const safeAllExpenses = Array.isArray(allExpenses) ? allExpenses : [];

  const inc = Number(totalIncome || 0);
  const exp = Number(totalExpenses || 0);
  const target = Number(targetSavings || 0);
  const saved = Number(actualSaved || 0);
  const balance = Number(availableBalance || 0);

  const savedBelowTarget = saved < target;
  const savingsPercent = target > 0 ? Math.min(Math.round((saved / target) * 100), 100) : 0;
  const savingsRateOfIncome = inc > 0 ? ((saved / inc) * 100).toFixed(1) : 0;

  const categoryTotals = safeAllExpenses.reduce((acc, item) => {
    const cat = item.expense_type || item.category || 'Others';
    acc[cat] = (acc[cat] || 0) + Number(item.amount || 0);
    return acc;
  }, {});

  const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const topCategory = sortedCategories.length > 0 ? sortedCategories[0] : null;

  let motivationMessage =
    'Log your first income entry so Citracker can calculate your savings target!';
  if (inc > 0 && savedBelowTarget) {
    const diff = target - saved;
    motivationMessage = `Heads up! This month you saved KES ${diff.toLocaleString()} lower than your ${savingsRule} target. Try trimming small daily wants to catch up!`;
  } else if (inc > 0) {
    motivationMessage = `Awesome discipline! You met your ${savingsRule} savings target of KES ${target.toLocaleString()}!`;
  }

  return (
    <div>
      {/* Header & Quick Action Buttons */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="fw-bold mb-0">Dashboard</h2>
          <p className="text-muted small mb-0">
            Welcome back, <strong>{user?.username || 'User'}</strong> — live KES financial overview
          </p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/income/add" className="btn btn-emerald fw-semibold">
            + Add Income
          </Link>
          <Link to="/expenses/add" className="btn btn-dark fw-semibold">
            + Add Expense
          </Link>
          {user?.is_staff && (
            <Link to="/admin-users" className="btn btn-outline-primary fw-semibold">
              + Add User
            </Link>
          )}
        </div>
      </div>

      {/* Dynamic Motivation Alert */}
      <div
        className={`alert ${
          savedBelowTarget && inc > 0 ? 'alert-warning' : 'alert-success'
        } border-0 shadow-sm d-flex justify-content-between align-items-center mb-4`}
      >
        <div>
          <strong>Motivation Coach ({savingsRule}):</strong> {motivationMessage}
        </div>
        <Link to="/savings" className="btn btn-sm btn-dark ms-3">
          Adjust Rule
        </Link>
      </div>

      {/* 4 KPI Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3 h-100">
            <div className="text-muted small fw-semibold">TOTAL INCOME</div>
            <div className="fs-4 fw-bold text-emerald mt-1">KES {inc.toLocaleString()}</div>
            <div className="small text-muted mt-1">{safeRecentIncomes.length} recent entries</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3 h-100">
            <div className="text-muted small fw-semibold">TOTAL EXPENSES</div>
            <div className="fs-4 fw-bold text-danger mt-1">KES {exp.toLocaleString()}</div>
            <div className="small text-muted mt-1">
              {topCategory ? `Top: ${topCategory[0]}` : 'No spending yet'}
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3 h-100">
            <div className="text-muted small fw-semibold">ACTUAL SAVED</div>
            <div className="fs-4 fw-bold text-primary mt-1">KES {saved.toLocaleString()}</div>
            <div className="small text-muted mt-1">Savings Rate: {savingsRateOfIncome}%</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3 h-100">
            <div className="text-muted small fw-semibold">AVAILABLE BALANCE</div>
            <div className="fs-4 fw-bold text-dark mt-1">KES {balance.toLocaleString()}</div>
            <div className="small text-muted mt-1">After expenses & savings</div>
          </div>
        </div>
      </div>

      {/* Middle Row: Spending Breakdown + Savings Goal Progress */}
      <div className="row g-4 mb-4">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold mb-0">Spending Breakdown by Category</h6>
              <span className="small text-muted">Total: KES {exp.toLocaleString()}</span>
            </div>

            {sortedCategories.length === 0 ? (
              <p className="text-muted small my-auto">
                Log expenses to see which categories take the biggest share of your budget.
              </p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {sortedCategories.map(([cat, amt]) => {
                  const pct = exp > 0 ? Math.round((amt / exp) * 100) : 0;
                  return (
                    <div key={cat}>
                      <div className="d-flex justify-content-between small mb-1">
                        <span className="fw-semibold">{cat}</span>
                        <span>
                          KES {amt.toLocaleString()} ({pct}%)
                        </span>
                      </div>
                      <div className="progress" style={{ height: '8px' }}>
                        <div className="progress-bar bg-danger" style={{ width: `${pct}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card border-0 shadow-sm p-4 h-100 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h6 className="fw-bold mb-0">Savings Target Progress</h6>
                <span className="badge bg-success bg-opacity-10 text-success">{savingsRule}</span>
              </div>
              <p className="text-muted small mb-3">
                Goal: <strong>KES {target.toLocaleString()}</strong> | Saved:{' '}
                <strong>KES {saved.toLocaleString()}</strong>
              </p>

              <div className="progress mb-2" style={{ height: '14px' }}>
                <div
                  className="progress-bar bg-success"
                  style={{ width: `${savingsPercent}%` }}
                ></div>
              </div>
              <div className="d-flex justify-content-between small text-muted mb-4">
                <span>{savingsPercent}% Complete</span>
                <span>
                  {saved >= target
                    ? 'Target Reached!'
                    : `KES ${(target - saved).toLocaleString()} to go`}
                </span>
              </div>
            </div>

            <div className="p-3 rounded bg-light border">
              <div className="small fw-semibold text-dark mb-1">Quick Budget Tip</div>
              <div className="small text-muted">
                {topCategory
                  ? `Your highest expense is ${topCategory[0]} (KES ${topCategory[1].toLocaleString()}). Trimming 10% here saves KES ${Math.round(
                      topCategory[1] * 0.1
                    ).toLocaleString()} extra!`
                  : 'Add your monthly salary and daily expenses to unlock personalized savings tips.'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Income & Expenses Tables */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white fw-bold d-flex justify-content-between">
              <span>Recent Income</span>
              <Link to="/income" className="small text-emerald text-decoration-none">
                View All &rarr;
              </Link>
            </div>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Occupation</th>
                    <th>Source</th>
                    <th className="text-end">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {safeRecentIncomes.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center text-muted py-3">
                        No income recorded yet.
                      </td>
                    </tr>
                  ) : (
                    safeRecentIncomes.map((i) => (
                      <tr key={i.id}>
                        <td className="fw-semibold">{i.occupation}</td>
                        <td className="text-muted small">{i.source}</td>
                        <td className="text-end text-emerald fw-bold">
                          KES {Number(i.amount || 0).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white fw-bold d-flex justify-content-between">
              <span>Recent Expenses</span>
              <Link to="/expenses" className="small text-danger text-decoration-none">
                View All &rarr;
              </Link>
            </div>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Category</th>
                    <th>Description</th>
                    <th className="text-end">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {safeRecentExpenses.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center text-muted py-3">
                        No expenses recorded yet.
                      </td>
                    </tr>
                  ) : (
                    safeRecentExpenses.map((e) => (
                      <tr key={e.id}>
                        <td>
                          <span className="badge bg-light text-dark border">
                            {e.expense_type || e.category}
                          </span>
                        </td>
                        <td className="text-muted small">{e.description}</td>
                        <td className="text-end text-danger fw-bold">
                          KES {Number(e.amount || 0).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
