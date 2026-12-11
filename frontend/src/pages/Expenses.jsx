import { useState } from 'react';
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const CATEGORIES = [
  'Food',
  'Transport',
  'Rent',
  'Shopping',
  'Bills',
  'Entertainment',
  'Education',
  'Others',
];

function ExpenseList({ items, onDelete }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-0">Expenses Ledger</h2>
          <p className="text-muted small mb-0">Track your spending across your 8 categories in KES</p>
        </div>
        <Link to="/expenses/add" className="btn btn-danger fw-semibold">+ Add Expense</Link>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Description</th>
                <th>Amount (KES)</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">
                    No expenses logged yet. Click <strong>+ Add Expense</strong> to record spending.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.date_spent}</td>
                    <td>
                      <span className="badge bg-light text-dark border">
                        {item.expense_type}
                      </span>
                    </td>
                    <td>{item.description}</td>
                    <td className="text-danger fw-bold">
                      KES {Number(item.amount || 0).toLocaleString()}
                    </td>
                    <td className="text-end">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary me-1"
                        onClick={() => setSelected(item)}
                      >
                        View
                      </button>
                      <Link
                        to={`/expenses/edit/${item.id}`}
                        className="btn btn-sm btn-outline-warning me-1"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => {
                          if (window.confirm('Delete this expense record?')) onDelete(item.id);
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
                <h5 className="modal-title fw-bold">Expense Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelected(null)}
                ></button>
              </div>
              <div className="modal-body">
                <p><strong>Category:</strong> {selected.expense_type}</p>
                <p><strong>Description:</strong> {selected.description}</p>
                <p><strong>Amount:</strong> KES {Number(selected.amount || 0).toLocaleString()}</p>
                <p className="mb-0"><strong>Date Spent:</strong> {selected.date_spent}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ExpenseForm({ items, onSave, isEdit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const existing = isEdit ? items.find((i) => i.id === Number(id)) : null;

  const [form, setForm] = useState(
    existing || {
      expense_type: CATEGORIES[0],
      description: '',
      amount: '',
      date_spent: new Date().toISOString().split('T')[0],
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
      navigate('/expenses');
    } catch (err) {
      setError(err.message || 'Failed to save expense.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: '540px' }}>
      <Link to="/expenses" className="text-decoration-none text-muted mb-3 d-inline-block">
        &larr; Back to Expenses Ledger
      </Link>
      <div className="card border-0 shadow-sm p-4">
        <h4 className="fw-bold mb-3">{isEdit ? 'Edit Expense' : 'Add New Expense'}</h4>
        {error && <div className="alert alert-danger py-2 small">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Category</label>
            <select
              className="form-select"
              value={form.expense_type}
              onChange={(e) => setForm({ ...form, expense_type: e.target.value })}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Description</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Monthly rent, Lunch, Electricity tokens"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Amount Spent (KES)</label>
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
            <label className="form-label fw-semibold">Date Spent</label>
            <input
              type="date"
              className="form-control"
              value={form.date_spent}
              onChange={(e) => setForm({ ...form, date_spent: e.target.value })}
              required
            />
          </div>
          <div className="d-flex gap-2">
            <button type="submit" disabled={saving} className="btn btn-danger fw-semibold">
              {saving ? 'Saving...' : 'Save Expense'}
            </button>
            <Link to="/expenses" className="btn btn-light border">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Expenses({ items = [], onRefresh }) {
  const safeItems = Array.isArray(items) ? items : [];

  const handleSave = async (data, editId) => {
    const payload = {
      expense_type: data.expense_type,
      description: data.description,
      amount: data.amount,
      date_spent: data.date_spent,
    };
    if (editId) {
      await api.updateExpense(editId, payload);
    } else {
      await api.createExpense(payload);
    }
    if (onRefresh) await onRefresh();
  };

  const handleDelete = async (id) => {
    await api.deleteExpense(id);
    if (onRefresh) await onRefresh();
  };

  return (
    <Routes>
      <Route path="/" element={<ExpenseList items={safeItems} onDelete={handleDelete} />} />
      <Route path="/add" element={<ExpenseForm items={safeItems} onSave={handleSave} />} />
      <Route path="/edit/:id" element={<ExpenseForm items={safeItems} onSave={handleSave} isEdit />} />
    </Routes>
  );
}

