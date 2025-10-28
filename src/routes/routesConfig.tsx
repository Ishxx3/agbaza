import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import PlateformePage from '../pages/PlateformePage';
import VerificationCodePage from '../pages/VerificationCodePage';
import InscriptionProfessionnelPage from '../pages/InscriptionProfessionnelPage';
import InscriptionEtablissementPage from '../pages/InscriptionEtablissementPage';
import PatientsPage from '../pages/PatientsPage';
import PatientDetailPage from '../pages/PatientDetailPage';
import AddPatientPage from '../pages/AddPatientPage';
import NotificationsPage from '../pages/NotificationsPage';
import ConsultationsPage from '../pages/ConsultationsPage';
import MinisterePage from '../pages/MinisterePage';
import PatientAppPage from '../pages/PatientAppPage';
import EtablissementPage from '../pages/EtablissementPage';
import GestionProduitsPage from '../pages/GestionProduitsPage';
import GestionLitsPage from '../pages/GestionLitsPage';
import GestionSangPage from '../pages/GestionSangPage';
import MedicalMapsPage from '../pages/MedicalMapsPage';
import MiseAJourMapsPage from '../pages/MiseAJourMapsPage';
import CommuniqueNouveauPage from '../pages/CommuniqueNouveauPage';
import CommuniquePartagerPage from '../pages/CommuniquePartagerPage';

import { withGeneralLayout } from '../services/pages.layout';

interface RouteConfig {
  path: string;
  element: JSX.Element;
}

const routesConfig: RouteConfig[] = [
  // Plateforme - Point d'entrée
  { path: '/', element: <PlateformePage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/verification-code', element: <VerificationCodePage /> },
  // Inscriptions (réservées à Professionnel & Établissement)
  { path: '/inscription/professionnel', element: <InscriptionProfessionnelPage /> },
  { path: '/inscription/etablissement', element: <InscriptionEtablissementPage /> },
  // Professionnel de santé
  { path: '/dashboard', element: withGeneralLayout(<HomePage />) },
  { path: '/patients', element: withGeneralLayout(<PatientsPage />) },
  { path: '/patients/add', element: withGeneralLayout(<AddPatientPage />) },
  { path: '/patients/:id', element: withGeneralLayout(<PatientDetailPage />) },
  { path: '/notifications', element: withGeneralLayout(<NotificationsPage />) },
  { path: '/consultations', element: withGeneralLayout(<ConsultationsPage />) },
  // Ministère
  { path: '/ministere', element: withGeneralLayout(<MinisterePage />) },
  { path: '/ministere/communique/nouveau', element: withGeneralLayout(<CommuniqueNouveauPage />) },
  { path: '/ministere/communique/partager', element: withGeneralLayout(<CommuniquePartagerPage />) },
  // Patient
  { path: '/patient-app', element: <PatientAppPage /> },
  // Établissement
  { path: '/etablissement', element: withGeneralLayout(<EtablissementPage />) },
  { path: '/etablissement/gestion-lits', element: withGeneralLayout(<GestionLitsPage />) },
  { path: '/etablissement/gestion-sang', element: withGeneralLayout(<GestionSangPage />) },
  { path: '/etablissement/gestion-produits', element: withGeneralLayout(<GestionProduitsPage />) },
  // Maps
  { path: '/medical-maps', element: withGeneralLayout(<MedicalMapsPage />) },
  { path: '/mise-a-jour-maps', element: withGeneralLayout(<MiseAJourMapsPage />) },
];

export default routesConfig;
