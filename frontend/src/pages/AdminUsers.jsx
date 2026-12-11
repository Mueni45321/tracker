import { useState } from 'react';

const INITIAL_USERS = [
  { id: 1, username: 'admin', name: 'System Admin', email: 'admin@citracker.app', role: 'Admin', lastLogin: 'Dec 11, 2026 00:20', income: 120000, expenses: 45000 },
  { id: 2, username: 'wanjiku', name: 'Wanjiku Mwangi', email: 'wanjiku@example.com', role: 'User', lastLogin: 'Dec 10, 2026 19:45', income: 80000, expenses: 28500 },
  { id: 3, username: 'brian_k', name: 'Brian Kamau', email: 'brian@example.com', role: 'User', lastLogin: 'Dec 09, 2026 14:10', income: 55000, expenses: 21000 },
];

export default function AdminUsers() {
  const [users] = useState(INITIAL_USERS);
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div>
      <h2 className="fw-bold mb-1">Administrator: User Directory</h2>
      <p className="text-muted small mb-4">Click any username to inspect their login activity and financial summary</p>

      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Username</th>
                <th>Role</th>
                <th>Last Login</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <button
                      type="button"
                      className="btn btn-link p-0 fw-bold text-emerald text-decoration-none"
                      onClick={() => setSelectedUser(u)}
                    >
                      {u.username}
                    </button>
                    <div className="small text-muted">{u.name}</div>
                  </td>
                  <td>
                    <span className={`badge ${u.role === 'Admin' ? 'bg-primary' : 'bg-light text-dark border'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="small text-success fw-semibold">{u.lastLogin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedUser && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">
              <div className="modal-header text-white" style={{ backgroundColor: '#0f172a' }}>
                <h5 className="modal-title fw-bold">User Info: {selectedUser.username}</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setSelectedUser(null)}></button>
              </div>
              <div className="modal-body p-4">
                <p><strong>Full Name:</strong> {selectedUser.name}</p>
                <p><strong>Email:</strong> {selectedUser.email}</p>
                <p><strong>Last Login:</strong> {selectedUser.lastLogin}</p>
                <p><strong>Total Income:</strong> KES {selectedUser.income.toLocaleString()}</p>
                <p className="mb-0"><strong>Total Expenses:</strong> KES {selectedUser.expenses.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
