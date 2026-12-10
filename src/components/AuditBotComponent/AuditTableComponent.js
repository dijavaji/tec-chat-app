import React, { useState } from 'react';
import { FiRefreshCw, FiSearch, FiFilter } from 'react-icons/fi';

const AuditTableComponent = ({ audits, onSelectAudit, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredAudits = audits.filter(audit => {
    const matchesSearch = audit.assistant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          audit.chatId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !typeFilter || audit.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const totalPages = Math.ceil(filteredAudits.length / itemsPerPage) || 1;
  const paginatedAudits = filteredAudits.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'failed':
      case 'fallido':
        return 'failed';
      case 'processing':
      case 'procesando':
        return 'processing';
      case 'completed':
      case 'completado':
      default:
        return 'completed';
    }
  };

  const getScoreClass = (score) => {
    if (score < 50) return 'low';
    if (score < 80) return 'medium';
    return 'high';
  };

  return (
    <div className="audit-table-section">
      <div className="audit-section-header">
        <h3>Auditorías Recientes</h3>
        <button className="btn-secondary-action" onClick={onRefresh}>
          <FiRefreshCw /> Actualizar
        </button>
      </div>

      {/* FILTERS */}
      <div className="audit-filters-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: '1 1 200px' }}>
          <FiSearch style={{ color: 'var(--color-text-muted)' }} />
          <input
            type="text"
            className="audit-filter-input"
            style={{ width: '100%' }}
            placeholder="Buscar por Asistente o Chat ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <input type="date" className="audit-filter-input" title="Fecha inicio" />
        <input type="date" className="audit-filter-input" title="Fecha fin" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FiFilter style={{ color: 'var(--color-text-muted)' }} />
          <select
            className="audit-filter-input"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="">Todos los Tipos</option>
            <option value="GAP">Gaps de Conocimiento</option>
            <option value="FRUSTRATION">Frustración</option>
            <option value="LOST_LEAD">Leads Perdidos</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="audit-table-card">
        <table className="audit-table">
          <thead>
            <tr>
              <th>Chat ID</th>
              <th>Asistente</th>
              <th>Estado</th>
              <th>Score</th>
              <th>Gaps</th>
              <th>Frustración</th>
              <th>Lead Perdido</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {paginatedAudits.length > 0 ? (
              paginatedAudits.map((item) => (
                <tr 
                  key={item.id} 
                  onClick={() => onSelectAudit(item)}
                  title="Haz clic para inspeccionar el detalle"
                >
                  <td style={{ fontFamily: 'monospace', color: 'var(--color-primary-glow)' }}>
                    {item.chatId}
                  </td>
                  <td><strong>{item.assistant}</strong></td>
                  <td>
                    <span className={`status-pill ${getStatusClass(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <span className={`score-pill ${getScoreClass(item.score)}`}>
                      {item.score}
                    </span>
                  </td>
                  <td>{item.gaps}</td>
                  <td>{item.frustration}</td>
                  <td style={{ color: item.lostLead !== '$0' ? '#4ade80' : 'inherit' }}>
                    {item.lostLead}
                  </td>
                  <td style={{ color: 'var(--color-text-muted)' }}>
                    {item.date}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '2rem' }}>
                  No se encontraron auditorías con los filtros seleccionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="audit-table-pagination">
          <span>
            Mostrando {paginatedAudits.length} de {filteredAudits.length} auditorías
          </span>
          <div className="pagination-controls">
            <button
              className="page-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            >
              &lt; Anterior
            </button>
            <span style={{ padding: '0.4rem 0.8rem' }}>
              Página <strong>{currentPage}</strong> de {totalPages}
            </span>
            <button
              className="page-btn"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            >
              Siguiente &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditTableComponent;
