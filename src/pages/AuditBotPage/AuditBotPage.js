import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FiPieChart, FiFileText } from 'react-icons/fi';
import {
  AuditMetricsComponent,
  AuditTableComponent,
  AuditDetailComponent
} from '../../components/AuditBotComponent';
import '../../components/AuditBotComponent/AuditBotComponent.css';

// Mock data inicial estructurado para conectar directamente con servicios REST
const INITIAL_AUDITS = [
  {
    id: 1,
    chatId: '#CHT-2026-001',
    title: 'Soporte Técnico - Planes',
    assistant: 'Sales Bot v2',
    assistantId: '45',
    status: 'Failed',
    score: 42,
    gaps: 12,
    frustration: '67%',
    lostLead: '$0',
    date: 'Jul 26, 2026',
    type: 'GAP',
    processedTime: '18.4s'
  },
  {
    id: 2,
    chatId: '#CHT-2026-002',
    title: 'Atención al Cliente - Garantías',
    assistant: 'Support Agent',
    assistantId: '12',
    status: 'Processing',
    score: 68,
    gaps: 5,
    frustration: '34%',
    lostLead: '$1,200',
    date: 'Jul 25, 2026',
    type: 'FRUSTRATION',
    processedTime: '12.1s'
  },
  {
    id: 3,
    chatId: '#CHT-2026-003',
    title: 'Flujo de Bienvenida Onboarding',
    assistant: 'Onboarding Flow',
    assistantId: '08',
    status: 'Completed',
    score: 94,
    gaps: 1,
    frustration: '12%',
    lostLead: '$0',
    date: 'Jul 25, 2026',
    type: 'GAP',
    processedTime: '8.3s'
  },
  {
    id: 4,
    chatId: '#CHT-2026-004',
    title: 'Calificación de Prospectos Pro',
    assistant: 'Lead Qualifier',
    assistantId: '22',
    status: 'Completed',
    score: 87,
    gaps: 3,
    frustration: '18%',
    lostLead: '$0',
    date: 'Jul 24, 2026',
    type: 'LOST_LEAD',
    processedTime: '14.5s'
  },
  {
    id: 5,
    chatId: '#CHT-2026-005',
    title: 'Preguntas Frecuentes y Tarifas',
    assistant: 'FAQ Bot',
    assistantId: '19',
    status: 'Failed',
    score: 31,
    gaps: 18,
    frustration: '82%',
    lostLead: '$3,500',
    date: 'Jul 24, 2026',
    type: 'LOST_LEAD',
    processedTime: '21.0s'
  }
];

export default function AuditBotPage() {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'detail'
  const [audits] = useState(INITIAL_AUDITS);
  const [selectedAudit, setSelectedAudit] = useState(INITIAL_AUDITS[0]);

  const handleSelectAudit = (audit) => {
    setSelectedAudit(audit);
    setActiveTab('detail');
  };

  const handleExportReport = () => {
    toast.info('Exportando reporte consolidado de auditorías...');
  };

  const handleExportPdf = () => {
    toast.info(`Generando PDF para ${selectedAudit.title}...`);
  };

  const handleRefresh = () => {
    toast.success('Auditorías actualizadas correctamente.');
  };

  return (
    <div className="audit-bot-container">
      {/* TABS DE NAVEGACIÓN */}
      <div className="audit-tabs-bar">
        <button
          className={`audit-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <FiPieChart /> Dashboard General
        </button>
        <button
          className={`audit-tab-btn ${activeTab === 'detail' ? 'active' : ''}`}
          onClick={() => setActiveTab('detail')}
        >
          <FiFileText /> Detalle: {selectedAudit ? selectedAudit.title : 'Soporte Técnico'}
        </button>
      </div>

      {/* CONTENIDO SEGÚN TAB ACTIVO */}
      {activeTab === 'dashboard' ? (
        <>
          <AuditMetricsComponent
            onViewRecommendations={() => setActiveTab('detail')}
            onExportReport={handleExportReport}
          />
          <AuditTableComponent
            audits={audits}
            onSelectAudit={handleSelectAudit}
            onRefresh={handleRefresh}
          />
        </>
      ) : (
        <AuditDetailComponent
          audit={selectedAudit}
          onBackToDashboard={() => setActiveTab('dashboard')}
          onExportPdf={handleExportPdf}
        />
      )}
    </div>
  );
}
