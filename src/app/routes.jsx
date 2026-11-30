import { Route, Routes } from 'react-router-dom';
import Layout from '../shared/components/Layout.jsx';
import HomePage from './HomePage.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import ApoioListPage from '../features/apoio/pages/ApoioListPage.jsx';
import CatalogoPage from '../features/ofertas/pages/CatalogoPage.jsx';
import MinhasOfertasPage from '../features/ofertas/pages/MinhasOfertasPage.jsx';
import LoginPage from '../features/contas/pages/LoginPage.jsx';
import CadastroPage from '../features/contas/pages/CadastroPage.jsx';
import FilaModeracaoPage from '../features/moderacao/pages/FilaModeracaoPage.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Áreas públicas (RF01) */}
        <Route index element={<HomePage />} />
        <Route path="apoio" element={<ApoioListPage />} />
        <Route path="servicos-e-vagas" element={<CatalogoPage />} />

        {/* Contas (RF09) */}
        <Route path="entrar" element={<LoginPage />} />
        <Route path="cadastro" element={<CadastroPage />} />

        {/* Área do ofertante (RF10, RF11) */}
        <Route path="minhas-ofertas" element={<MinhasOfertasPage />} />

        {/* Área administrativa (RF12) */}
        <Route path="moderacao" element={<FilaModeracaoPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
