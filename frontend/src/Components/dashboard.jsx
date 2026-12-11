
import React, { useState } from 'react';

function dashboard() {
  const [activePage, setActivePage] = useState('Dashboard');

  const navigation = [
    { name: 'Dashboard', icon: 'bi-grid-1x2' },
    { name: 'Expenses', icon: 'bi-wallet2' },
    { name: 'Income', icon: 'bi-cash-stack' },
    { name: 'Savings', icon: 'bi-piggy-bank' },
    { name: 'Reports', icon: 'bi-file-earmark-bar-graph' },
  ];

  const transactions = [
    { name: 'Naivas Supermarket', category: 'Food & Groceries', date: '09 Dec 2026', amount: '- KSh 2,500', type: 'expense', icon: 'bi-cart3' },
    { name: 'Monthly Salary', category: 'Employment', date: '08 Dec 2026', amount: '+ KSh 35,000', type: 'income', icon: 'bi-briefcase' },
    { name: 'Matatu Fare', category: 'Transport', date: '07 Dec 2026', amount: '- KSh 300', type: 'expense', icon: 'bi-bus-front' },
    { name: 'Freelance Work', category: 'Other Income', date: '06 Dec 2026', amount: '+ KSh 5,000', type: 'income', icon: 'bi-laptop' },
  ];

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <i className="bi bi-wallet-fill"></i>
          </div>
          <div>
            <h4>SpendWise</h4>
            <span>PERSONAL FINANCE</span>
          </div>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-link-custom ${activePage === item.name ? 'active' : ''}`}
              onClick={() => setActivePage(item.name)}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className={`nav-link-custom ${activePage === 'Profile' ? 'active' : ''}`}
            onClick={() => setActivePage('Profile')}
          >
            <i className="bi bi-person-circle"></i>
            <span>My Profile</span>
          </button>

          <button
            className="nav-link-custom"
            onClick={() => setActivePage('Settings')}
          >
            <i className="bi bi-gear"></i>
            <span>Settings</span>
          </button>

          <div className="sidebar-user">
            <div className="user-avatar">MM</div>
            <div>
              <strong>Mercy Mutua</strong>
              <span>Personal Account</span>
            </div>
            <i className="bi bi-three-dots"></i>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="top-header">
          <div>
            <p className="welcome-label">PERSONAL FINANCE</p>
            <h2>Welcome back, Mercy!</h2>
            <p className="header-subtitle">
              Here's an overview of your finances.
            </p>
          </div>

          <div className="header-actions">
            <button className="notification-button">
              <i className="bi bi-bell"></i>
              <span></span>
            </button>

            <div className="header-date">
              <i className="bi bi-calendar3"></i>
              December 2026
            </div>
          </div>
        </header>

        {/* SUMMARY CARDS */}
        <section className="summary-grid">

          <div className="summary-card">
            <div className="summary-top">
              <div className="summary-icon income-icon">
                <i className="bi bi-arrow-down-left"></i>
              </div>
              <span className="summary-caption">TOTAL INCOME</span>
            </div>
            <h3>KSh 40,000</h3>
            <p>Money received</p>
          </div>

          <div className="summary-card">
            <div className="summary-top">
              <div className="summary-icon expense-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
              <span className="summary-caption">TOTAL EXPENSES</span>
            </div>
            <h3>KSh 12,500</h3>
            <p>Money spent</p>
          </div>

          <div className="summary-card">
            <div className="summary-top">
              <div className="summary-icon savings-icon">
                <i className="bi bi-piggy-bank"></i>
              </div>
              <span className="summary-caption">TOTAL SAVINGS</span>
            </div>
            <h3>KSh 8,000</h3>
            <p>Money put aside</p>
          </div>

          <div className="summary-card balance-card">
            <div className="summary-top">
              <div className="summary-icon balance-icon">
                <i className="bi bi-wallet2"></i>
              </div>
              <span className="summary-caption">REMAINING BALANCE</span>
            </div>
            <h3>KSh 27,500</h3>
            <p>Available balance</p>
          </div>

        </section>

        {/* MAIN DASHBOARD GRID */}
        <section className="dashboard-grid">

          {/* TRANSACTIONS */}
          <div className="content-card transactions-card">
            <div className="section-heading">
              <div>
                <h4>Recent Transactions</h4>
                <p>Your latest financial activities</p>
              </div>
              <button className="view-all-button">View all</button>
            </div>

            <div className="transaction-list">
              {transactions.map((transaction, index) => (
                <div className="transaction-row" key={index}>
                  <div className={`transaction-icon ${transaction.type}`}>
                    <i className={`bi ${transaction.icon}`}></i>
                  </div>

                  <div className="transaction-details">
                    <strong>{transaction.name}</strong>
                    <span>{transaction.category} · {transaction.date}</span>
                  </div>

                  <strong className={`transaction-amount ${transaction.type}`}>
                    {transaction.amount}
                  </strong>
                </div>
              ))}
            </div>
          </div>

          {/* SAVINGS */}
          <div className="content-card savings-card">
            <div className="section-heading">
              <div>
                <h4>Savings Overview</h4>
                <p>Your savings progress</p>
              </div>
              <i className="bi bi-three-dots section-menu"></i>
            </div>

            <div className="savings-total">
              <span>Total saved</span>
              <h2>KSh 8,000</h2>
            </div>

            <div className="progress-information">
              <span>Monthly savings target</span>
              <strong>KSh 10,000</strong>
            </div>

            <div className="progress custom-progress">
              <div className="progress-bar" style={{ width: '80%' }}></div>
            </div>

            <p className="progress-caption">80% of your target achieved</p>

            <div className="savings-message">
              <i className="bi bi-stars"></i>
              <span>You're making good progress towards your savings goal.</span>
            </div>
          </div>

        </section>

        {/* SMART TIPS */}
        <section className="smart-tips">
          <div className="tips-icon">
            <i className="bi bi-lightbulb"></i>
          </div>
          <div>
            <h4>Smart Tip of the Day</h4>
            <p>
              Try setting aside a portion of your income immediately after
              receiving it. This can help you build a consistent savings habit.
            </p>
          </div>
          <i className="bi bi-stars tips-decoration"></i>
        </section>

        <footer className="dashboard-footer">
          <span>© 2026 SpendWise. All rights reserved.</span>
          <span>Manage your money with confidence.</span>
        </footer>

      </main>
    </div>
  );
}

export default dashboard;
