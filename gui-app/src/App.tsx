import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './v1/Landing';
import AddExpenseV1 from './v1/AddExpense';
import ViewExpenseV1 from './v1/ViewExpense';
import AnalyticsV1 from './v1/Analytics';
import AddExpenseV2 from './v2/AddExpense';
import ViewExpenseV2 from './v2/ViewExpense';
import AnalyticsV2 from './v2/Analytics';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/v1/add" element={<AddExpenseV1 />} />
        <Route path="/v1/view" element={<ViewExpenseV1 />} />
        <Route path="/v1/analytics" element={<AnalyticsV1 />} />
        <Route path="/v2/add" element={<AddExpenseV2 />} />
        <Route path="/v2/view" element={<ViewExpenseV2 />} />
        <Route path="/v2/analytics" element={<AnalyticsV2 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
