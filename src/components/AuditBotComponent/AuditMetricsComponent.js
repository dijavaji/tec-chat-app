import React from 'react';
import { FiTrendingDown, FiDollarSign, FiFileText, FiDownload } from 'react-icons/fi';
import { MdOutlineWarningAmber, MdOutlineSentimentDissatisfied } from 'react-icons/md';
import { BiTrendingDown } from 'react-icons/bi';

const AuditMetricsComponent = ({ onViewRecommendations, onExportReport }) => {
  return (
    <div className="audit-metrics-section">
      {/* NORTH STAR METRIC */}
      <div className="north-star-card">
        <div className="north-star-grid">
          <div className="north-star-info">
            <div className="north-star-title">Audit Score General</div>
            <div className="north-star-score-wrapper">
              <span className="north-star-score">42</span>
              <span className="badge-critical">🔴 Crítico</span>
            </div>
            <div className="north-star-meta">
              Última auditoría: 26 de Julio, 2026 a las 12:35 PM &nbsp;•&nbsp; Procesado en 18.4s
            </div>
          </div>

          <div className="north-star-actions">
            <button 
              className="btn-primary-action" 
              onClick={onViewRecommendations}
            >
              <FiFileText /> Ver Recomendaciones
            </button>
            <button 
              className="btn-secondary-action" 
              onClick={onExportReport}
            >
              <FiDownload /> Exportar Reporte
            </button>
          </div>
        </div>
      </div>

      {/* 4 METRICS CARDS */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-card-header">
            <span className="metric-title">Total Gaps</span>
            <div className="metric-icon-box">
              <MdOutlineWarningAmber />
            </div>
          </div>
          <div className="metric-value">12</div>
          <div className="metric-trend trend-down">
            <FiTrendingDown /> ↓ 2 desde la semana pasada
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card-header">
            <span className="metric-title">Tasa de Frustración</span>
            <div className="metric-icon-box">
              <MdOutlineSentimentDissatisfied />
            </div>
          </div>
          <div className="metric-value">67%</div>
          <div className="metric-trend trend-down">
            <BiTrendingDown /> ↑ 12% desde la semana pasada
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card-header">
            <span className="metric-title">Leads Perdidos</span>
            <div className="metric-icon-box">
              <FiDollarSign />
            </div>
          </div>
          <div className="metric-value">$0</div>
          <div className="metric-trend trend-neutral">
            Sin cambios
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card-header">
            <span className="metric-title">Tendencia de Sentimiento</span>
            <div className="metric-icon-box">
              <BiTrendingDown />
            </div>
          </div>
          <div className="metric-value">▼ 23%</div>
          <div className="metric-trend trend-down">
            En declive
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditMetricsComponent;
