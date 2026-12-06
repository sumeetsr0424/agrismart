import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { FarmProvider } from './context/FarmContext';
import { ErrorBoundary } from './components/ErrorBoundary';

import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { AgriMedPage } from './pages/AgriMedPage';
import { DosageCalculatorPage } from './pages/DosageCalculatorPage';
import { CropDoctorPage } from './pages/CropDoctorPage';
import { LabelScannerPage } from './pages/LabelScannerPage';
import { AgriBotPage } from './pages/AgriBotPage';
import { CropRecommendationPage } from './pages/CropRecommendationPage';
import { WeatherPage } from './pages/WeatherPage';
import { MandiPricesPage } from './pages/MandiPricesPage';
import { ProfitCalculatorPage } from './pages/ProfitCalculatorPage';
import { SoilHealthPage } from './pages/SoilHealthPage';
import { IrrigationPage } from './pages/IrrigationPage';
import { CalendarPage } from './pages/CalendarPage';
import { SchemesPage } from './pages/SchemesPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { StorageTransportPage } from './pages/StorageTransportPage';
import { ExpertsPage } from './pages/ExpertsPage';
import { LearningHubPage } from './pages/LearningHubPage';
import { CropWastePage } from './pages/CropWastePage';
import { CommunityPage } from './pages/CommunityPage';
import { MyFarmPage } from './pages/MyFarmPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <FarmProvider>
          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true,
            }}
          >
            <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/agrimed" element={<AgriMedPage />} />
            <Route path="/dosage-calculator" element={<DosageCalculatorPage />} />
            <Route path="/crop-doctor" element={<CropDoctorPage />} />
            <Route path="/label-scanner" element={<LabelScannerPage />} />
            <Route path="/agribot" element={<AgriBotPage />} />
            <Route path="/crop-recommendation" element={<CropRecommendationPage />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="/mandi-prices" element={<MandiPricesPage />} />
            <Route path="/profit-calculator" element={<ProfitCalculatorPage />} />
            <Route path="/soil-health" element={<SoilHealthPage />} />
            <Route path="/irrigation" element={<IrrigationPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/schemes" element={<SchemesPage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/storage-transport" element={<StorageTransportPage />} />
            <Route path="/experts" element={<ExpertsPage />} />
            <Route path="/learning" element={<LearningHubPage />} />
            <Route path="/crop-waste" element={<CropWastePage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/my-farm" element={<MyFarmPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </BrowserRouter>
        </FarmProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
