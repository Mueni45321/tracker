import { useState } from 'react';
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

function IncomeList({ items, onDelete }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-0">Income Ledger</h2>
          <p className="text-muted small mb-0">Track your occupations, income sources, and earnings in KES</p>
        </div>
        <Link to="/income/add" className="btn btn-emerald fw-semibold">+ Add Income</Link>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Date</th>
                <th>Occupation</th>
                <th>Source</th>
                <th>Amount (KES)</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">
                    No income records yet. Click <strong>+ Add Income</strong> to add your first entry.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.date_received}</td>
                    <td className="fw-semibold">{item.occupation}</td>
                    <td>{item.source}</td>
                    <td className="text-emerald fw-bold">KES {Number(item.amount).toLocaleString()}</td>
                    <td className="text-end">
                      <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => setSelected(item)}>
                        View
                      </button>
                      <Link to={`/income/edit/${item.id}`} className="btn btn-sm btn-outline-warning me-1">
                        Edit
                      </Link>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => {
                          if (window.confirm('Delete this income record?')) onDelete(item.id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Income Details</h5>
                <button type="button" className="btn-close" onClick={() => setSelected(null)}></button>
              </div>
              <div className="modal-body">
                <p><strong>Occupation:</strong> {selected.occupation}</p>
                <p><strong>Source:</strong> {selected.source}</p>
                <p><strong>Amount:</strong> KES {Number(selected.amount).toLocaleString()}</p>
                <p className="mb-0"><strong>Date Received:</strong> {selected.date_received}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function IncomeForm({ items, onSave, isEdit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const existing = isEdit ? items.find((i) => i.id === Number(id)) : null;

  const [form, setForm] = useState(
    existing || {
      occupation: '',
      source: '',
      amount: '',
      date_received: new Date().toISOString().split('T')[0],
    }
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSave(form, existing?.id);
      navigate('/income');
    } catch (err) {
      setError(err.message || 'Failed to save income.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: '540px' }}>
      <Link to="/income" className="text-decoration-none text-muted mb-3 d-inline-block">
        &larr; Back to Income Ledger
      </Link>
      <div className="card border-0 shadow-sm p-4">
        <h4 className="fw-bold mb-3">{isEdit ? 'Edit Income' : 'Add New Income'}</h4>
        {error && <div className="alert alert-danger py-2 small">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Occupation</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Software Developer, Teacher"
              value={form.occupation}
              onChange={(e) => setForm({ ...form, occupation: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Income Source</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Monthly Salary, M-Pesa Client Payout"
              value={form.source}
              onChange={(e) => setForm({ ...form, source: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Amount / Salary (KES)</label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Date Received</label>
            <input
              type="date"
              className="form-control"
              value={form.date_received}
              onChange={(e) => setForm({ ...form, date_received: e.target.value })}
              required
            />
          </div>
          <div className="d-flex gap-2">
            <button type="submit" disabled={saving} className="btn btn-emerald fw-semibold">
              {saving ? 'Saving...' : 'Save Income'}
            </button>
            <Link to="/income" className="btn btn-light border">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Income({ items = [], onRefresh }) {
  const handleSave = async (data, editId) => {
    const payload = {
      occupation: data.occupation,
      source: data.source,
      amount: data.amount,
      date_received: data.date_received,
    };
    if (editId) {
      await api.updateIncome(editId, payload);
    } else {
      await api.createIncome(payload);
    }
    if (onRefresh) await onRefresh();
  };

  const handleDelete = async (id) => {
    await api.deleteIncome(id);
    if (onRefresh) await onRefresh();
  };

  return (
    <Routes>
      <Route path="/" element={<IncomeList items={items} onDelete={handleDelete} />} />
      <Route path="/add" element={<IncomeForm items={items} onSave={handleSave} />} />
      <Route path="/edit/:id" element={<IncomeForm items={items} onSave={handleSave} isEdit />} />
    </Routes>
  );
}
