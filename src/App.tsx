import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme/theme';
import { EstimateProvider } from './context/EstimateContext';
import ErrorBoundary from './components/ErrorBoundary';

// Sherwin-Williams Estimation Pages
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import EstimateDashboard from './pages/EstimateDashboard';
import EstimateOption from './pages/EstimateOption';
import EstimatePresentation from './pages/EstimatePresentation';
import TemplateSelection from './pages/TemplateSelection';
import RoomSelection from './pages/RoomSelection';
import RoomConfiguration from './pages/RoomConfiguration';
import ColorSelection from './pages/ColorSelection';
import LineItemDetails from './pages/LineItemDetails';
import AdditionalItems from './pages/AdditionalItems';
import FinalSummary from './pages/FinalSummary';

/**
 * Main App component with routing, theme, and state management
 * Sherwin-Williams Painting Estimation Sandbox
 */
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <EstimateProvider>
          <BrowserRouter>
            <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/estimates" element={<Home />} />
            <Route path="/estimate/:id" element={<EstimateDashboard />} />
            <Route path="/estimate-option" element={<EstimateOption />} />
            <Route path="/estimate-presentation" element={<EstimatePresentation />} />
            <Route path="/template-selection" element={<TemplateSelection />} />
            <Route path="/room-selection" element={<RoomSelection />} />
            <Route path="/room-config/:roomId" element={<RoomConfiguration />} />
            <Route path="/color-selection" element={<ColorSelection />} />
            <Route path="/line-item-details" element={<LineItemDetails />} />
            <Route path="/additional-items" element={<AdditionalItems />} />
            <Route path="/final-summary" element={<FinalSummary />} />
            </Routes>
          </BrowserRouter>
        </EstimateProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
