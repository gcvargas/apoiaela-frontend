import { Route, Routes } from 'react-router-dom';
import Layout from '../shared/components/Layout.jsx';
import HomePage from './HomePage.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import SupportListPage from '../features/support/pages/SupportListPage.jsx';
import SupportDetailPage from '../features/support/pages/SupportDetailPage.jsx';
import MySupportRequestsPage from '../features/support/pages/MySupportRequestsPage.jsx';
import VolunteerQueuePage from '../features/support/pages/VolunteerQueuePage.jsx';
import OfferCatalogPage from '../features/offers/pages/OfferCatalogPage.jsx';
import OfferDetailPage from '../features/offers/pages/OfferDetailPage.jsx';
import MyOffersPage from '../features/offers/pages/MyOffersPage.jsx';
import LoginPage from '../features/accounts/pages/LoginPage.jsx';
import SignUpPage from '../features/accounts/pages/SignUpPage.jsx';
import ModerationQueuePage from '../features/moderation/pages/ModerationQueuePage.jsx';
import JobDetailPage from '../features/offers/pages/JobDetailPage.jsx';
import ServiceDetailPage from '../features/offers/pages/ServiceDetailPage.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Áreas públicas (RF01) */}
        <Route index element={<HomePage />} />
        <Route path="apoio" element={<SupportListPage />} />
        <Route path="apoio/:id" element={<SupportDetailPage />} />
        <Route path="servicos-e-vagas/servicos/:id" element={<ServiceDetailPage />} />
        <Route path="servicos-e-vagas/vagas/:id" element={<JobDetailPage />} />
        <Route path="servicos-e-vagas" element={<OfferCatalogPage />} />
        <Route path="servicos-e-vagas/:id" element={<OfferDetailPage />} />

        {/* Contas (RF09) */}
        <Route path="entrar" element={<LoginPage />} />
        <Route path="cadastro" element={<SignUpPage />} />
        <Route path="minhas-solicitacoes" element={<MySupportRequestsPage />} />
        <Route path="fila-de-atendimento" element={<VolunteerQueuePage />} />

        {/* Área do ofertante (RF10, RF11) */}
        <Route path="minhas-ofertas" element={<MyOffersPage />} />

        {/* Área administrativa (RF12) */}
        <Route path="moderacao" element={<ModerationQueuePage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
