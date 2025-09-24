import { useState } from "react";

function App() {
  const [page, setPage] = useState("home"); // 'home', 'expense', 'calculator'

  // Expense Splitter states
  const [people, setPeople] = useState([]);
  const [name, setName] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [payer, setPayer] = useState("");

  // Calculator state
  const [calcInput, setCalcInput] = useState("");

  // Expense Splitter functions
  const handleAddPerson = () => {
    if (name.trim() && !people.includes(name)) {
      setPeople([...people, name]);
      setName("");
    }
  };
  const handleRemovePerson = (person) => setPeople(people.filter((p) => p !== person));
  const handleRemoveExpense = (index) => setExpenses(expenses.filter((_, i) => i !== index));

  // Calculator functions
  const handleCalcClick = (value) => setCalcInput(calcInput + value);
  const handleCalcClear = () => setCalcInput("");
  const handleCalcEvaluate = () => {
    try {
  // Safe evaluation for math expressions
  const result = Function(`"use strict"; return (${calcInput})`)();
  setCalcInput(result.toString());
} catch {
  setCalcInput("Error");
}
  }
  return (
    <div style={styles.app}>
      {page === "home" && (
        <div style={styles.homeBox}>
          <h1 style={styles.title}>Welcome</h1>
          <p style={styles.subtitle}>Choose an app to continue:</p>
          <button style={styles.btn} onClick={() => setPage("expense")}>
            Expense Splitter
          </button>
          <button style={styles.btn} onClick={() => setPage("calculator")}>
            Calculator
          </button>
        </div>
      )}

      {page === "expense" && (
        <div style={styles.expBox}>
          <button style={styles.btn} onClick={() => setPage("home")}>← Back</button>
          <h1 style={styles.title}>Expense Splitter</h1>

          {/* People Section */}
          <section style={styles.card}>
            <h2>People</h2>
            <div style={styles.formRow}>
              <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={styles.input}
              />
              <button onClick={handleAddPerson} style={styles.btn}>Add</button>
            </div>
            <ul style={styles.list}>
              {people.map((person, idx) => (
                <li key={idx} style={styles.listItem}>
                  <span>{person}</span>
                  <button onClick={() => handleRemovePerson(person)} style={styles.deleteBtn}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Expenses Section */}
          <section style={styles.card}>
            <h2>Expenses</h2>
            <div style={styles.formRow}>
              <input
                type="text"
                placeholder="Description"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                style={styles.input}
              />
              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={styles.input}
              />
              <select value={payer} onChange={(e) => setPayer(e.target.value)} style={styles.input}>
                <option value="">Select Payer</option>
                {people.map((p, idx) => (
                  <option key={idx} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <button
              onClick={() => {
                if (desc.trim() && amount > 0 && payer) {
                  setExpenses([...expenses, { desc, amount: Number(amount), payer }]);
                  setDesc("");
                  setAmount("");
                  setPayer("");
                }
              }}
              style={styles.btn}
            >
              Add Expense
            </button>
            <ul style={styles.list}>
              {expenses.map((exp, idx) => (
                <li key={idx} style={styles.listItem}>
                  <span>{exp.desc} - ₹{exp.amount} (paid by {exp.payer})</span>
                  <button onClick={() => handleRemoveExpense(idx)} style={styles.deleteBtn}>Delete</button>
                </li>
              ))}
            </ul>
          </section>

          {/* Settlement Section */}
          <section style={styles.card}>
            <h2>Settlement</h2>
            {people.length === 0 || expenses.length === 0 ? (
              <p style={styles.muted}>Add people and expenses to see settlement.</p>
            ) : (
              <ul style={styles.list}>
                {(() => {
                  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
                  const share = total / people.length;
                  const paidMap = {};
                  people.forEach((p) => (paidMap[p] = 0));
                  expenses.forEach((e) => (paidMap[e.payer] += e.amount));
                  return people.map((p, idx) => {
                    const balance = paidMap[p] - share;
                    return (
                      <li key={idx} style={styles.listItem}>
                        <span>{p}</span>
                        <span style={{ color: balance > 0 ? "green" : balance < 0 ? "red" : "#888", fontWeight: "bold" }}>
                          {balance > 0 ? `Should receive ₹${balance.toFixed(2)}` :
                           balance < 0 ? `Should pay ₹${Math.abs(balance).toFixed(2)}` :
                           "Settled"}
                        </span>
                      </li>
                    );
                  });
                })()}
              </ul>
            )}
          </section>
        </div>
      )}

      {page === "calculator" && (
        <div style={styles.expBox}>
          <button style={styles.btn} onClick={() => setPage("home")}>← Back</button>
          <h1 style={styles.title}>Calculator</h1>
          <input
            type="text"
            value={calcInput}
            readOnly
            style={{...styles.input, marginBottom: "10px", textAlign: "right"}}
          />
          <div style={{display: "grid", gridTemplateColumns: "repeat(4, 60px)", gap: "10px"}}>
            {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"].map((btn, idx) => (
              <button
                key={idx}
                style={styles.btn}
                onClick={() => {
                  if(btn === "=") handleCalcEvaluate();
                  else if(btn === "C") handleCalcClear();
                  else handleCalcClick(btn);
                }}
              >
                {btn}
              </button>
            ))}
            <button style={{...styles.btn, gridColumn: "span 4", background: "#FF4500"}} onClick={handleCalcClear}>C</button>
          </div>
        </div>
      )}
    </div>
  );
}

// Styles (black + rust-orange theme)
const styles = {
  app: {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "20px",
    background: "#000000",
    color: "#fff",
  },
  homeBox: {
    background: "#1a1a1a",
    padding: "40px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
    width: "100%",
    maxWidth: "500px",
  },
  expBox: {
    width: "100%",
    maxWidth: "600px",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "10px",
    textAlign: "center",
    color: "#FF6700",
  },
  subtitle: {
    fontSize: "1.1rem",
    marginBottom: "20px",
    textAlign: "center",
    color: "#FF914D",
  },
  btn: {
    background: "#FF6700",
    color: "#fff",
    padding: "10px 18px",
    fontSize: "1rem",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    margin: "5px",
    transition: "0.3s ease",
  },
  card: {
    background: "#1a1a1a",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
  },
  formRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "10px",
  },
  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "none",
    flex: "1 1 120px",
    background: "#333",
    color: "#fff",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
    background: "#1a1a1a",
    padding: "6px 10px",
    borderRadius: "6px",
  },
  deleteBtn: {
    background: "#FF4500",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    padding: "2px 6px",
    cursor: "pointer",
  },
  muted: {
    color: "#ccc",
    textAlign: "center",
  },
};

export default App;
