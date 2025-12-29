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
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import CustomerProfile from './pages/CustomerProfile';

/**
 * Main App component with v1/v2 versioned routing
 * - /v1/* = Classic Flow
 * - /v2/* = Modern Flow
 * - Legacy routes (no prefix) = Aliases to v2
 */
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <EstimateProvider>
          <BrowserRouter>
            <Routes>
              {/* Entry / Version Picker */}
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />

              {/* V1 Routes - Classic Flow */}
              <Route path="/v1/estimates" element={<Home />} />
              <Route path="/v1/estimate/:id" element={<EstimateDashboard />} />
              <Route path="/v1/estimate-option" element={<EstimateOption />} />
              <Route path="/v1/estimate-presentation" element={<EstimatePresentation />} />
              <Route path="/v1/template-selection" element={<TemplateSelection />} />
              <Route path="/v1/room-selection" element={<RoomSelection />} />
              <Route path="/v1/room-config/:roomId" element={<RoomConfiguration />} />
              <Route path="/v1/color-selection" element={<ColorSelection />} />
              <Route path="/v1/line-item-details" element={<LineItemDetails />} />
              <Route path="/v1/additional-items" element={<AdditionalItems />} />
              <Route path="/v1/final-summary" element={<FinalSummary />} />
              <Route path="/v1/customer-profile" element={<CustomerProfile />} />

              {/* V2 Routes - Modern Flow */}
              <Route path="/v2/estimates" element={<Home />} />
              <Route path="/v2/estimate/:id" element={<EstimateDashboard />} />
              <Route path="/v2/estimate-option" element={<EstimateOption />} />
              <Route path="/v2/estimate-presentation" element={<EstimatePresentation />} />
              <Route path="/v2/template-selection" element={<TemplateSelection />} />
              <Route path="/v2/room-selection" element={<RoomSelection />} />
              <Route path="/v2/room-config/:roomId" element={<RoomConfiguration />} />
              <Route path="/v2/color-selection" element={<ColorSelection />} />
              <Route path="/v2/line-item-details" element={<LineItemDetails />} />
              <Route path="/v2/additional-items" element={<AdditionalItems />} />
              <Route path="/v2/final-summary" element={<FinalSummary />} />
              <Route path="/v2/customer-profile" element={<CustomerProfile />} />

              {/* Legacy Routes - Aliases to V2 (Modern Flow) */}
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
              <Route path="/customer-profile" element={<CustomerProfile />} />

              {/* Non-versioned Pages */}
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </BrowserRouter>
        </EstimateProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
