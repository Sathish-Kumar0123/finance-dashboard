import { useState } from "react";

export default function Transactions({ transactions, setTransactions, role }) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  // filter
  const filtered = transactions
    .filter(t =>
      t.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter(t => (typeFilter ? t.type === typeFilter : true));

  // sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortOrder === "asc") return a.amount - b.amount;
    if (sortOrder === "desc") return b.amount - a.amount;
    return 0;
  });

  // add transaction (admin only)
  const addTransaction = () => {
    const newTx = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      amount: 1000,
      category: "Misc",
      type: "expense"
    };

    setTransactions([...transactions, newTx]);
  };

  return (
    <div className="card">
      <h2>Transactions</h2>

      {/* Search */}
      <input
        placeholder="Search category..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filter */}
      <select onChange={(e) => setTypeFilter(e.target.value)}>
        <option value="">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Sorting */}
      <select onChange={(e) => setSortOrder(e.target.value)}>
        <option value="">No Sort</option>
        <option value="asc">Amount ↑</option>
        <option value="desc">Amount ↓</option>
      </select>

      {/* Admin Add */}
      {role === "admin" && (
        <button onClick={addTransaction}>+ Add</button>
      )}

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        {/* Empty state */}
        {sorted.length === 0 ? (
          <tbody>
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No transactions found
              </td>
            </tr>
          </tbody>
        ) : (
          <tbody>
            {sorted.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>₹{t.amount}</td>
                <td>{t.category}</td>
                <td>{t.type}</td>
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
}