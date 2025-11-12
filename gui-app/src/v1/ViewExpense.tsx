import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import viteLogo from '/vite.svg';
import './ViewExpense.css';

function ViewExpense() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Generate 15 expense items for the list
  const expenses = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    description: `Expense Item ${i + 1}`,
    amount: (Math.random() * 1000).toFixed(2),
    category: ['Food', 'Travel', 'Bills'][i % 3],
    date: new Date(2024, 0, i + 1).toLocaleDateString(),
  }));

  const filteredExpenses = expenses.filter((expense) =>
    expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    expense.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="view-expense-container">
      <img src={viteLogo} alt="View Expense" className="page-image" />
      <h1>View Expenses</h1>

      <div className="form-group">
        <label htmlFor="search-input">Search</label>
        <input
          id="search-input"
          type="text"
          className="textbox"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search expenses..."
        />
      </div>

      <div className="expense-list-container">
        <ul className="expense-list">
          {filteredExpenses.map((expense) => (
            <li key={expense.id} className="expense-item">
              <div className="expense-info">
                <strong>{expense.description}</strong>
                <span>${expense.amount}</span>
                <span className="category">{expense.category}</span>
                <span className="date">{expense.date}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <button onClick={() => navigate('/v1/analytics')} className="next-button">
        Next
      </button>
    </div>
  );
}

export default ViewExpense;

