import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [accounts, setAccounts] = useState([]);
  const [status, setStatus] = useState("Connecting to backend...");
  const [error, setError] = useState("");

  const apiUrl =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    fetch(`${apiUrl}/api/accounts`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Backend returned HTTP ${response.status}`);
        }

        return response.json();
      })
      .then((data) => {
        setAccounts(data.accounts || []);
        setStatus("Backend connected successfully");
      })
      .catch((requestError) => {
        console.error(requestError);
        setStatus("Backend connection failed");
        setError(
          "Unable to load account data. Confirm that the backend is running on port 5000."
        );
      });
  }, [apiUrl]);

  const totalBalance = accounts.reduce(
    (total, account) => total + Number(account.balance),
    0
  );

  return (
    <div className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">DevBank Digital Banking Platform</p>
          <h1>Account Management Dashboard</h1>
          <p className="subtitle">
            React frontend connected to the NodeJS backend microservice.
          </p>
        </div>

        <div className="connection-card">
          <span className={error ? "status-dot error-dot" : "status-dot"} />
          <span>{status}</span>
        </div>
      </header>

      <main className="content">
        <section className="summary-grid">
          <article className="summary-card">
            <span>Total Accounts</span>
            <strong>{accounts.length}</strong>
          </article>

          <article className="summary-card">
            <span>Active Accounts</span>
            <strong>
              {
                accounts.filter(
                  (account) => account.status === "Active"
                ).length
              }
            </strong>
          </article>

          <article className="summary-card">
            <span>Combined Balance</span>
            <strong>
              ${totalBalance.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}
            </strong>
          </article>
        </section>

        <section className="table-card">
          <div className="table-header">
            <p className="eyebrow dark">Customer Portfolio</p>
            <h2>Account Information</h2>
          </div>

          {error ? (
            <div className="error-message">{error}</div>
          ) : accounts.length === 0 ? (
            <div className="loading-message">
              Loading DevBank account data...
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Account ID</th>
                    <th>Customer Name</th>
                    <th>Account Type</th>
                    <th>Balance</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {accounts.map((account) => (
                    <tr key={account.id}>
                      <td>{account.id}</td>
                      <td>{account.customerName}</td>
                      <td>{account.accountType}</td>
                      <td>
                        ${Number(account.balance).toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        })}
                      </td>
                      <td>
                        <span className="active-badge">
                          {account.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
