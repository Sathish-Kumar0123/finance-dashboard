export default function Insights({ transactions }) {

  const expenses = transactions.filter(t => t.type === "expense");

  const categories = {};
  expenses.forEach(t => {
    categories[t.category] = (categories[t.category] || 0) + t.amount;
  });

  const highest = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];

  // total amount
  const totalAmount = transactions.reduce((a, b) => a + b.amount, 0);

  return (
    <div className="card">
      <h2>Insights</h2>

      {highest ? (
        <p>Highest spending: {highest[0]} (₹{highest[1]})</p>
      ) : (
        <p>No expense data</p>
      )}

      <p>Total Transactions: {transactions.length}</p>
      <p>Total Amount: ₹{totalAmount}</p>
    </div>
  );
}