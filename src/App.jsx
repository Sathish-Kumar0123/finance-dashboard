import { useState, useEffect } from "react";
import { initialData } from "./data";
import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import Transactions from "./components/Transactions";
import RoleToggle from "./components/RoleToggle";
import Insights from "./components/Insights";
import "./index.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("data");
    return saved ? JSON.parse(saved) : initialData;
  });

  const [role, setRole] = useState("viewer");

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div className="container">
      <h1>💰 Finance Dashboard</h1>

      <RoleToggle role={role} setRole={setRole} />

      <SummaryCards transactions={transactions} />
      <Charts transactions={transactions} />
      <Insights transactions={transactions} />

      <Transactions
        transactions={transactions}
        setTransactions={setTransactions}
        role={role}
      />
    </div>
  );
}

export default App;