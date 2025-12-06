import React, { useState, useEffect } from 'react';
import './TransactionHistory.css';
import { apiService } from '../services/apiService';

const TransactionHistory = ({ account }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterByWallet, setFilterByWallet] = useState(false);

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        const walletAddress = filterByWallet && account ? account : null;
        const data = await apiService.getTransactions(walletAddress, 50);
        setTransactions(data.transactions || []);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [account, filterByWallet]);

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  if (loading) {
    return (
      <div className="transaction-history-container">
        <div className="loading">Loading transactions...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="transaction-history-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="transaction-history-container">
      <div className="transaction-header">
        <h2>Transaction History</h2>
        {account && (
          <div className="filter-controls">
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={filterByWallet}
                onChange={(e) => setFilterByWallet(e.target.checked)}
              />
              <span>Filter by my wallet ({formatAddress(account)})</span>
            </label>
          </div>
        )}
      </div>

      <div className="transactions-list">
        {transactions.length === 0 ? (
          <p className="no-transactions">No transactions found</p>
        ) : (
          transactions.map((tx) => (
            <div key={tx.id} className="transaction-card">
              <div className="transaction-header-info">
                <span className={`transaction-type ${tx.type}`}>{tx.type.replace('_', ' ')}</span>
                <span className={`transaction-status ${tx.status}`}>{tx.status}</span>
              </div>
              <div className="transaction-details">
                <div className="transaction-detail-item">
                  <label>From:</label>
                  <span className="address">{formatAddress(tx.from)}</span>
                </div>
                <div className="transaction-detail-item">
                  <label>To:</label>
                  <span className="address">{formatAddress(tx.to)}</span>
                </div>
                <div className="transaction-detail-item">
                  <label>Amount:</label>
                  <span>{tx.amount} {tx.currency}</span>
                </div>
                <div className="transaction-detail-item">
                  <label>Timestamp:</label>
                  <span>{formatDate(tx.timestamp)}</span>
                </div>
                {tx.blockNumber && (
                  <div className="transaction-detail-item">
                    <label>Block:</label>
                    <span>#{tx.blockNumber}</span>
                  </div>
                )}
              </div>
              {tx.blockchainTxHash && (
                <div className="transaction-hash">
                  <label>Transaction Hash:</label>
                  <span className="hash">{tx.blockchainTxHash}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;


