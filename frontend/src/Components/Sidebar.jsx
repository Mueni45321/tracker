import { NavLink } from 'react-router-dom';
import Logo from './Logo';

export default function Sidebar({ user, onLogout }) {
  return (
    <>
      <aside className="sidebar p-3 d-flex flex-column justify-content-between">
        <div>
          <div className="mb-4 px-2">
            <Logo lightText={true} />
          </div>

          <ul className="nav flex-column gap-1">
            <li className="nav-item">
              <NavLink to="/home" className="nav-link">
                <span>📊</span> Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/income" className="nav-link">
                <span>💵</span> Income
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/expenses" className="nav-link">
                <span>🧾</span> Expenses
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/savings" className="nav-link">
                <span>🐷</span> Savings Rules
              </NavLink>
            </li>
            <li className="nav-item mt-3 pt-3 border-top border-secondary border-opacity-25">
              <NavLink to="/profile" className="nav-link">
                <span>👤</span> Profile
              </NavLink>
            </li>
            {user?.is_staff && (
              <li className="nav-item">
                <NavLink to="/admin-users" className="nav-link">
                  <span>👥</span> Manage Users (Admin)
                </NavLink>
              </li>
            )}
          </ul>
        </div>

        {/* Clickable Logged-In User Badge */}
        <div className="px-2 pt-3 border-top border-secondary border-opacity-25">
          <button
            type="button"
            className="btn w-100 text-start d-flex align-items-center gap-2 p-2 rounded mb-2 border-0"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
            data-bs-toggle="modal"
            data-bs-target="#loggedInUserModal"
          >
            <div
              className="rounded-circle bg-success text-white fw-bold d-flex align-items-center justify-content-center"
              style={{ width: '34px', height: '34px' }}
            >
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <div className="text-white fw-semibold text-truncate">{user?.username}</div>
              <div className="text-secondary" style={{ fontSize: '0.72rem' }}>View user info &rarr;</div>
            </div>
          </button>

          <button onClick={onLogout} className="btn btn-sm btn-outline-light w-100">
            Logout
          </button>
        </div>
      </aside>

      {/* Logged-In User Details Modal */}
      <div className="modal fade" id="loggedInUserModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header text-white" style={{ backgroundColor: '#0f172a' }}>
              <h5 className="modal-title fw-bold">Logged-In User Details</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body p-4">
              <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-between px-0">
                  <span className="text-muted">Full Name:</span>
                  <strong>{user?.name || 'Not set'}</strong>
                </li>
                <li className="list-group-item d-flex justify-content-between px-0">
                  <span className="text-muted">Username:</span>
                  <strong>{user?.username}</strong>
                </li>
                <li className="list-group-item d-flex justify-content-between px-0">
                  <span className="text-muted">Email:</span>
                  <strong>{user?.email || 'Not provided'}</strong>
                </li>
                <li className="list-group-item d-flex justify-content-between px-0">
                  <span className="text-muted">Role:</span>
                  <strong>{user?.is_staff ? 'Administrator' : 'Standard User'}</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

