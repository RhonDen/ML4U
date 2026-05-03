import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MSeriesPage from './pages/MSeriesPage';
import TeamPage from './pages/TeamPage';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<MSeriesPage />} />
          <Route path="/champion/:id" element={<TeamPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
