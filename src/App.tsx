import {
  IonApp,
  IonContent,
  IonHeader,
  IonIcon,
  IonLabel,
  IonPage,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  IonTitle,
  IonToolbar,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import {
  homeOutline,
  documentTextOutline,
  receiptOutline,
  businessOutline,
  informationCircleOutline,
} from 'ionicons/icons';
import { Navigate, Route } from 'react-router-dom';

/* Importação das telas */
import Contratos from './pages/Contratos';
import Dashboard from './pages/Dashboard';
import Tab3 from './pages/Tab3';
// Quando criarmos os arquivos reais, descomente abaixo e remova os componentes temporários:
// import Empresas from './pages/Empresas';
// import Sobre from './pages/Sobre';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Ionic Dark Mode */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

/* Telas temporárias para Empresas e Sobre até criarmos os arquivos dedicados */
const EmpresasTemp: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Empresas</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent className="ion-padding">
      Tela de Empresas em construção.
    </IonContent>
  </IonPage>
);

const SobreTemp: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Sobre</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent className="ion-padding">
      Sistema de Controle de Contratos — Versão 1.0
    </IonContent>
  </IonPage>
);

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          {/* Dashboard definido como tela principal (index) */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/contratos" element={<Contratos />} />
          <Route path="/notas-fiscais" element={<Tab3 />} />
          <Route path="/empresas" element={<EmpresasTemp />} />
          <Route path="/sobre" element={<SobreTemp />} />

          {/* Redireciona a raiz "/" direto para o Dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </IonRouterOutlet>

        <IonTabBar slot="bottom">
          <IonTabButton tab="dashboard" href="/dashboard">
            <IonIcon aria-hidden="true" icon={homeOutline} />
            <IonLabel>Início</IonLabel>
          </IonTabButton>

          <IonTabButton tab="contratos" href="/contratos">
            <IonIcon aria-hidden="true" icon={documentTextOutline} />
            <IonLabel>Contratos</IonLabel>
          </IonTabButton>

          <IonTabButton tab="notas-fiscais" href="/notas-fiscais">
            <IonIcon aria-hidden="true" icon={receiptOutline} />
            <IonLabel>Notas Fiscais</IonLabel>
          </IonTabButton>

          <IonTabButton tab="empresas" href="/empresas">
            <IonIcon aria-hidden="true" icon={businessOutline} />
            <IonLabel>Empresas</IonLabel>
          </IonTabButton>

          <IonTabButton tab="sobre" href="/sobre">
            <IonIcon aria-hidden="true" icon={informationCircleOutline} />
            <IonLabel>Sobre</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;