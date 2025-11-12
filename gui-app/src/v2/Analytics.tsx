import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import viteLogo from '/vite.svg';
import './Analytics.css';

function Analytics() {
  const navigate = useNavigate();
  const [selectedCategories, setSelectedCategories] = useState({
    Food: true,
    Travel: true,
    Bills: true,
  });
  const [chartTitle, setChartTitle] = useState('Monthly Expenses');

  const handleCheckboxChange = (category: string) => {
    setSelectedCategories((prev) => ({
      ...prev,
      [category]: !prev[category as keyof typeof prev],
    }));
  };

  // Sample data for the bar chart
  const chartData = [
    { month: 'Jan', Food: 400, Travel: 240, Bills: 200 },
    { month: 'Feb', Food: 300, Travel: 139, Bills: 180 },
    { month: 'Mar', Food: 200, Travel: 980, Bills: 250 },
    { month: 'Apr', Food: 278, Travel: 390, Bills: 220 },
    { month: 'May', Food: 189, Travel: 480, Bills: 190 },
  ];

  // Filter data based on selected categories
  const filteredData = chartData.map((item) => {
    const filtered: Record<string, any> = { month: item.month };
    if (selectedCategories.Food) filtered.Food = item.Food;
    if (selectedCategories.Travel) filtered.Travel = item.Travel;
    if (selectedCategories.Bills) filtered.Bills = item.Bills;
    return filtered;
  });

  return (
    <div className="analytics-container">
      <button onClick={() => navigate('/v2/add')} className="home-button">
        Home
      </button>
      <img src={viteLogo} alt="Analytics" className="page-image" />
      <h1>Visual Analytics</h1>

      <div className="content-wrapper">
        <div className="left-panel">
          <div className="form-group">
            <label>Select Categories to Display</label>
            <div className="checkbox-group">
              <label htmlFor="checkbox-food">
                <input
                  id="checkbox-food"
                  type="checkbox"
                  checked={selectedCategories.Food}
                  onChange={() => handleCheckboxChange('Food')}
                />
                Food
              </label>
              <label htmlFor="checkbox-travel">
                <input
                  id="checkbox-travel"
                  type="checkbox"
                  checked={selectedCategories.Travel}
                  onChange={() => handleCheckboxChange('Travel')}
                />
                Travel
              </label>
              <label htmlFor="checkbox-bills">
                <input
                  id="checkbox-bills"
                  type="checkbox"
                  checked={selectedCategories.Bills}
                  onChange={() => handleCheckboxChange('Bills')}
                />
                Bills
              </label>
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="form-group">
            <label htmlFor="chart-title-input">Chart Title</label>
            <input
              id="chart-title-input"
              type="text"
              className="textbox"
              value={chartTitle}
              onChange={(e) => setChartTitle(e.target.value)}
              placeholder="Enter chart title"
            />
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height={450}>
              <BarChart data={filteredData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                {selectedCategories.Food && <Bar dataKey="Food" fill="#8884d8" />}
                {selectedCategories.Travel && <Bar dataKey="Travel" fill="#82ca9d" />}
                {selectedCategories.Bills && <Bar dataKey="Bills" fill="#ffc658" />}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <button onClick={() => navigate('/v2/view')} className="next-button">
        Next
      </button>
    </div>
  );
}

export default Analytics;

