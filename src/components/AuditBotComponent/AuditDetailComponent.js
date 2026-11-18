import React from 'react';
import { FiArrowLeft, FiDownload, FiAlertTriangle, FiSmile, FiDollarSign, FiZap } from 'react-icons/fi';

const AuditDetailComponent = ({ audit, onBackToDashboard, onExportPdf }) => {
  const currentAudit = audit || {
    chatId: '#10234',
    assistantId: '45',
    title: 'Soporte Técnico - Planes',
    date: '20 de Julio, 2026 a las 2:32 PM',
    score: 42,
    processedTime: '18.4s'
  };

  return (
    <div className="audit-detail-section">
      {/* HEADER BAR */}
      <div className="audit-detail-header-card">
        <div>
          <button className="audit-back-btn" onClick={onBackToDashboard}>
            <FiArrowLeft /> Volver al Dashboard
          </button>
          <h2 className="audit-detail-title">{currentAudit.title || 'Soporte Técnico - Planes'}</h2>
          <p className="audit-detail-meta">
            Chat ID: <strong>{currentAudit.chatId}</strong> &nbsp;|&nbsp; 
            Assistant ID: <strong>{currentAudit.assistantId || '45'}</strong> &nbsp;|&nbsp; 
            {currentAudit.date}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="detail-score-box">
            <div className="detail-score-val">{currentAudit.score}</div>
            <span className="badge-critical">🔴 Crítico</span>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.4rem' }}>
              Procesado en {currentAudit.processedTime || '18.4s'}
            </div>
          </div>
          <button className="btn-secondary-action" onClick={onExportPdf}>
            <FiDownload /> Exportar PDF
          </button>
        </div>
      </div>

      {/* 4-CARD GRID */}
      <div className="detail-grid-4">

        {/* CARD 1: KNOWLEDGE GAPS */}
        <div className="detail-card">
          <div className="detail-card-head">
            <h4><FiAlertTriangle style={{ color: '#fbbf24' }} /> Knowledge Gaps (2)</h4>
          </div>
          <div className="detail-card-body">
            <div className="gap-item-box">
              <div className="gap-q">P: "¿Cuál es el precio del plan premium?"</div>
              <div className="gap-ans">Bot: "Lo siento, no poseo información sobre ese plan."</div>
              <div className="gap-meta-row">
                <span><strong>Confianza:</strong> 91%</span>
                <span style={{ color: '#f87171' }}><strong>Severidad:</strong> ALTA</span>
              </div>
              <div className="gap-suggestion-box">
                ✅ <strong>Sugerencia:</strong> "El Plan Premium cuesta $29.99/mes e incluye: soporte 24/7, usuarios ilimitados, integraciones API y reportes avanzados."
              </div>
            </div>

            <div className="gap-item-box">
              <div className="gap-q">P: "¿Ofrecen descuento por pago anual?"</div>
              <div className="gap-ans">Bot: "Tenemos varios planes disponibles."</div>
              <div className="gap-meta-row">
                <span><strong>Confianza:</strong> 87%</span>
                <span style={{ color: '#fbbf24' }}><strong>Severidad:</strong> MEDIA</span>
              </div>
              <div className="gap-suggestion-box">
                ✅ <strong>Sugerencia:</strong> "Sí, ofrecemos 20% de descuento en pago anual. Premium anual: $287.88 (ahorro de $71.94 frente al mensual)."
              </div>
            </div>
          </div>
        </div>

        {/* CARD 2: SENTIMENT ANALYSIS */}
        <div className="detail-card">
          <div className="detail-card-head">
            <h4><FiSmile style={{ color: '#f87171' }} /> Análisis de Sentimiento</h4>
          </div>
          <div className="detail-card-body">
            <div style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
              <div><strong>Tendencia:</strong> 📉 EN DECLIVE</div>
              <div style={{ color: '#f87171', marginTop: '0.2rem' }}>
                <strong>Frustración detectada:</strong> ✅ (84% confianza)
              </div>
            </div>

            <div className="sentiment-timeline-wrapper">
              <div className="timeline-gradient-line"></div>
              <div className="timeline-nodes">
                <div className="timeline-node">
                  <div className="node-score" style={{ color: '#4ade80' }}>0.50</div>
                  <div className="node-label">NEUTRAL</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>Msg #55001</div>
                </div>
                <div className="timeline-node">
                  <div className="node-score" style={{ color: '#fbbf24' }}>0.20</div>
                  <div className="node-label">NEGATIVO</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>Msg #55003</div>
                </div>
                <div className="timeline-node">
                  <div className="node-score" style={{ color: '#f87171' }}>0.08</div>
                  <div className="node-label">MUY CRÍTICO</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>Msg #55004</div>
                </div>
              </div>
            </div>

            <div className="sentiment-alert-box">
              <strong>⚠️ Marcadores de frustración detectados:</strong> "cómo es posible", "es una burla", "nunca más", "inútil"
            </div>
          </div>
        </div>

        {/* CARD 3: LOST LEAD */}
        <div className="detail-card">
          <div className="detail-card-head">
            <h4><FiDollarSign style={{ color: '#4ade80' }} /> Lead Perdido</h4>
          </div>
          <div className="detail-card-body">
            <div className="lost-lead-banner">
              <div className="lost-lead-number">$359.88</div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                Valor estimado en riesgo
              </div>
            </div>

            <div style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
              <div><strong>Lead calificado detectado:</strong> ✅</div>
              <div><strong>Lead Score:</strong> 78%</div>
            </div>

            <div className="info-note">
              <strong>Causa raíz:</strong>
              <p style={{ marginTop: '0.4rem', color: 'var(--color-text-muted)' }}>
                El usuario demostró intención explícita de compra solicitando precio del plan, pero el bot no ofreció respuesta sobre tarifas, provocando abandono.
              </p>
            </div>

            <div className="info-note actionable">
              <strong style={{ color: '#fbbf24' }}>🔧 Acción recomendada:</strong>
              <p style={{ marginTop: '0.4rem', color: '#fcd34d' }}>
                Activar trigger: si pregunta precios → responder con tabla + demo + escalar a agente humano de inmediato si detecta frustración.
              </p>
            </div>
          </div>
        </div>

        {/* CARD 4: RECOMMENDATIONS */}
        <div className="detail-card">
          <div className="detail-card-head">
            <h4><FiZap style={{ color: 'var(--color-primary-glow)' }} /> Recomendaciones (3)</h4>
          </div>
          <div className="detail-card-body">
            <div className="rec-card-item">
              <div className="rec-card-title">🔴 ALTA: Agregar FAQ sobre precios de planes</div>
              <div className="rec-card-text">
                El Plan Premium cuesta $29.99/mes e incluye soporte 24/7 y 20% off en pago anual.
              </div>
              <div className="rec-card-meta">
                <span>Impacto: +15% conversión</span>
                <span>• Esfuerzo: BAJO</span>
              </div>
            </div>

            <div className="rec-card-item">
              <div className="rec-card-title">🔴 ALTA: Escalación humana inmediata ante frustración</div>
              <div className="rec-card-text">
                Cuando el análisis de sentimiento registre score &lt; 0.3 → derivar a operador humano con el contexto completo.
              </div>
              <div className="rec-card-meta">
                <span>Impacto: -40% abandono</span>
                <span>• Esfuerzo: MEDIO</span>
              </div>
            </div>

            <div className="rec-card-item medium">
              <div className="rec-card-title">🟡 MEDIA: Reentrenar con consultas comerciales</div>
              <div className="rec-card-text">
                Incorporar 50 ejemplos adicionales de preguntas de comparativa de planes y presupuestos.
              </div>
              <div className="rec-card-meta">
                <span>Impacto: +25% precisión</span>
                <span>• Esfuerzo: MEDIO</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AuditDetailComponent;
