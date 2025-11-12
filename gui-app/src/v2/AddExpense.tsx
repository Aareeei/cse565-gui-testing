import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import viteLogo from '/vite.svg';
import './AddExpense.css';

function AddExpense() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [sliderValue, setSliderValue] = useState(5);
  const [category, setCategory] = useState('Food');

  const handleSave = () => {
    // Save logic would go here
    console.log('Saving expense:', { amount, sliderValue, category });
  };

  const handleClear = () => {
    setAmount('');
    setSliderValue(5);
    setCategory('Food');
  };

  return (
    <div className="add-expense-container">
      <div className="header-section">
        <h1>Add Expense</h1>
        <img src={viteLogo} alt="Add Expense" className="page-image" />
      </div>
      
      <div className="form-group">
        <label htmlFor="amount-input">Amount ($)</label>
        <input
          id="amount-input"
          type="text"
          className="textbox"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
        />
      </div>

      <div className="form-group">
        <label htmlFor="priority-slider">Priority (1-10): {sliderValue}</label>
        <input
          id="priority-slider"
          type="range"
          min="1"
          max="10"
          value={sliderValue}
          onChange={(e) => setSliderValue(Number(e.target.value))}
          className="slider"
        />
      </div>

      <div className="form-group">
        <label>Category</label>
        <div className="radio-group">
          <label htmlFor="category-food">
            <input
              id="category-food"
              type="radio"
              name="category"
              value="Food"
              checked={category === 'Food'}
              onChange={(e) => setCategory(e.target.value)}
            />
            Food
          </label>
          <label htmlFor="category-travel">
            <input
              id="category-travel"
              type="radio"
              name="category"
              value="Travel"
              checked={category === 'Travel'}
              onChange={(e) => setCategory(e.target.value)}
            />
            Travel
          </label>
          <label htmlFor="category-bills">
            <input
              id="category-bills"
              type="radio"
              name="category"
              value="Bills"
              checked={category === 'Bills'}
              onChange={(e) => setCategory(e.target.value)}
            />
            Bills
          </label>
        </div>
      </div>

      <div className="button-group">
        <button onClick={() => navigate('/v2/analytics')}>Next</button>
        <button onClick={handleSave}>Save</button>
        <button onClick={handleClear}>Clear</button>
        <button onClick={() => navigate('/v2/analytics')}>Analytics</button>
      </div>
    </div>
  );
}

export default AddExpense;

