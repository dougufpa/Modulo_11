import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonBadge,
  IonIcon,
  IonProgressBar,
  IonChip,
  IonLabel,
  IonButton,
  IonButtons,
} from '@ionic/react';
import {
  wifiOutline,
  documentTextOutline,
  timeOutline,
  alertCircleOutline,
  walletOutline,
  chevronForwardOutline,
  // personCircleOutline,
} from 'ionicons/icons';
import './Dashboard.css';
import React, { useState } from 'react';

// Tipagem alinhada com as futuras tabelas do SQLite
type SituacaoNF = 'Recebido' | 'Em fiscalização' | 'Aprovado' | 'Apropriado' | 'Pago';

interface NotaFiscalResumo {
  id: number;
  numeroContrato: string;
  numeroNF: string;
  tipoDocumento: 'NF' | 'Fatura';
  nomeEmpresa: string;
  competencia: string;
  valor: number;
  situacao: SituacaoNF;
  detalheStatus: string;
}

const Dashboard: React.FC = () => {
  // Dados fictícios consolidados de TODOS os contratos
  const [resumoGeral] = useState({
    ipServidor: '192.168.1.18:8080',
    valorGlobalTotal: 2816204.35,
    valorTotalPago: 411655.12,
    contratosAtivos: 5,
    nfsEmFiscalizacao: 1,
    contratosVencendo: 0,
  });

  // Dados fictícios das 3 últimas Notas Fiscais cadastradas
  const [ultimasNotas] = useState<NotaFiscalResumo[]>([
    {
      id: 1,
      numeroContrato: '01/2026',
      numeroNF: '450',
      tipoDocumento: 'NF',
      nomeEmpresa: 'Belém Rio Segurança LTDA',
      competencia: '12/2026',
      valor: 42920.00,
      situacao: 'Em fiscalização',
      detalheStatus: 'Falta parecer administrativo',
    },
    {
      id: 2,
      numeroContrato: '03/2026',
      numeroNF: '112',
      tipoDocumento: 'NF',
      nomeEmpresa: 'L G Serviços Profissionais LTDA',
      competencia: '12/2026',
      valor: 41991.25,
      situacao: 'Aprovado',
      detalheStatus: 'Liberado p/ pagamento',
    },
    {
      id: 3,
      numeroContrato: '02/2026',
      numeroNF: '89',
      tipoDocumento: 'Fatura',
      nomeEmpresa: 'Bradok Soluções Coorporativas',
      competencia: '12/2026',
      valor: 1800.0,
      situacao: 'Apropriado',
      detalheStatus: 'Liquidado no sistema',
    },
  ]);

  const formatarMoeda = (valor: number) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const percentualExecutado =
    resumoGeral.valorGlobalTotal > 0
      ? resumoGeral.valorTotalPago / resumoGeral.valorGlobalTotal
      : 0;

  const saldoRestante =
    resumoGeral.valorGlobalTotal - resumoGeral.valorTotalPago;

  const getBadgeClass = (situacao: SituacaoNF) => {
    switch (situacao) {
      case 'Recebido':
        return 'badge-recebido';
      case 'Em fiscalização':
        return 'badge-fiscalizacao';
      case 'Aprovado':
        return 'badge-aprovado';
      case 'Apropriado':
        return 'badge-apropriado';
    }
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="dashboard-toolbar">
          <IonTitle className="dashboard-title">Dashboard</IonTitle>
          <IonButtons slot="end">
            {/* <IonButton routerLink="/configuracoes" aria-label="Configurações">
              <IonIcon slot="icon-only" icon={personCircleOutline} size="large" />
            </IonButton> */}
          </IonButtons>
        </IonToolbar>

        {/* Indicador de acesso via Intranet Wi-Fi */}
        <div className="intranet-bar">
          <div className="intranet-pill">
            <IonIcon icon={wifiOutline} />
            <span className="status-dot" />
            <span>{resumoGeral.ipServidor} • Local</span>
          </div>
        </div>
      </IonHeader>

      <IonContent fullscreen className="dashboard-content">
        {/* 1. RESUMO FINANCEIRO E CONTRATOS ATIVOS */}
        <div className="section-header">
          <h2>Resumo Financeiro</h2>
        </div>

        <IonGrid className="kpi-grid">
          <IonRow>
            {/* Card Principal: Valor Global Total e Valor Pago */}
            <IonCol size="8">
              <IonCard className="kpi-card kpi-hero">
                <IonCardContent>
                  <span className="kpi-label">Valor Global dos Contratos</span>
                  <div className="kpi-value-primary">
                    {formatarMoeda(resumoGeral.valorGlobalTotal)}
                  </div>

                  <div className="kpi-sub-row">
                    <span className="kpi-sub-label">Total Pago (NFs):</span>
                    <strong className="kpi-sub-value">
                      {formatarMoeda(resumoGeral.valorTotalPago)}
                    </strong>
                  </div>

                  <IonProgressBar
                    value={percentualExecutado}
                    className="kpi-progress"
                  />
                  <span className="kpi-footnote">
                    {Math.round(percentualExecutado * 100)}% executado do global
                  </span>
                </IonCardContent>
              </IonCard>
            </IonCol>

            {/* Card Lateral: Quantidade de Contratos Ativos */}
            <IonCol size="4">
              <IonCard
                className="kpi-card kpi-active-contracts"
                button
                routerLink="/tabs/contratos"
              >
                <IonCardContent>
                  <div className="kpi-icon-box">
                    <IonIcon icon={documentTextOutline} />
                  </div>
                  <span className="kpi-label">Contratos Ativos</span>
                  <div className="kpi-value-count">
                    {resumoGeral.contratosAtivos}
                  </div>
                  <span className="kpi-footnote">vigentes</span>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* SUGESTÃO: INDICADORES CONSOLIDADOS DE TODOS OS CONTRATOS */}
        <div className="section-header">
          <h2>Resumo Geral dos Contratos</h2>
        </div>

        <div className="alerts-scroll-container">
          <IonChip className="alert-chip chip-warning">
            <IonIcon icon={timeOutline} />
            <IonLabel>{resumoGeral.nfsEmFiscalizacao} NFs em Fiscalização</IonLabel>
          </IonChip>

          <IonChip className="alert-chip chip-danger">
            <IonIcon icon={alertCircleOutline} />
            <IonLabel>
              {resumoGeral.contratosVencendo} Contrato Vencendo (25d)
            </IonLabel>
          </IonChip>

          <IonChip className="alert-chip chip-neutral">
            <IonIcon icon={walletOutline} />
            <IonLabel>Saldo a Executar: {formatarMoeda(saldoRestante)}</IonLabel>
          </IonChip>
        </div>

        {/* 2. ÚLTIMAS 3 NOTAS FISCAIS CADASTRADAS */}
        <div className="section-header section-header-action">
          <h2>Últimas Notas Fiscais</h2>
          <IonButton
            fill="clear"
            size="small"
            routerLink="/tabs/notas-fiscais"
            className="ver-todas-btn"
          >
            Ver todas
            <IonIcon slot="end" icon={chevronForwardOutline} />
          </IonButton>
        </div>

        <div className="nf-list">
          {ultimasNotas.map((nf) => (
            <IonCard
              key={nf.id}
              className="nf-card"
              button
              routerLink={`/notas-fiscais/${nf.id}`}
            >
              <IonCardContent className="nf-card-content">
                <div className="nf-top-row">
                  <span className="nf-contrato">
                    Contrato {nf.numeroContrato}
                  </span>
                  <IonBadge className={`nf-badge ${getBadgeClass(nf.situacao)}`}>
                    {nf.situacao}
                  </IonBadge>
                </div>

                <div className="nf-empresa">{nf.nomeEmpresa}</div>

                <div className="nf-doc-info">
                  {nf.tipoDocumento} nº {nf.numeroNF} ({nf.competencia})
                </div>

                <div className="nf-bottom-row">
                  <span className="nf-valor">{formatarMoeda(nf.valor)}</span>
                  <span className="nf-detalhe">{nf.detalheStatus}</span>
                </div>
              </IonCardContent>
            </IonCard>
          ))}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Dashboard;