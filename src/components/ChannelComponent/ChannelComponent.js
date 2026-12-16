import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
  FaWhatsapp,
  FaTelegramPlane,
  FaFacebookMessenger,
  FaInstagram,
  FaShieldAlt,
  FaPaperPlane,
  FaSignal,
  FaBatteryThreeQuarters
} from 'react-icons/fa';
import {
  FiClock,
  FiInfo,
  FiRefreshCw,
  FiCheckCircle,
  FiAlertCircle,
  FiSmartphone
} from 'react-icons/fi';
import ModalComponent from '../ui/ModalComponent';
import './ChannelComponent.css';

// SVG de código QR nítido para evitar problemas con URLs externas rotas
const QrCodeGraphic = () => (
  <svg
    viewBox="0 0 200 200"
    className="qr-image"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Código QR para vincular WhatsApp"
  >
    {/* Fondo blanco base */}
    <rect width="200" height="200" fill="#ffffff" />
    {/* Marcadores de posición - Esquina superior izquierda */}
    <rect x="20" y="20" width="46" height="46" fill="#0A0F1A" rx="4" />
    <rect x="26" y="26" width="34" height="34" fill="#ffffff" rx="2" />
    <rect x="32" y="32" width="22" height="22" fill="#0A0F1A" rx="2" />
    
    {/* Marcadores de posición - Esquina superior derecha */}
    <rect x="134" y="20" width="46" height="46" fill="#0A0F1A" rx="4" />
    <rect x="140" y="26" width="34" height="34" fill="#ffffff" rx="2" />
    <rect x="146" y="32" width="22" height="22" fill="#0A0F1A" rx="2" />

    {/* Marcadores de posición - Esquina inferior izquierda */}
    <rect x="20" y="134" width="46" height="46" fill="#0A0F1A" rx="4" />
    <rect x="26" y="140" width="34" height="34" fill="#ffffff" rx="2" />
    <rect x="32" y="146" width="22" height="22" fill="#0A0F1A" rx="2" />

    {/* Módulos de datos estilizados */}
    <rect x="74" y="22" width="8" height="8" fill="#0A0F1A" />
    <rect x="90" y="22" width="16" height="8" fill="#0A0F1A" />
    <rect x="114" y="22" width="8" height="16" fill="#0A0F1A" />
    
    <rect x="74" y="38" width="16" height="8" fill="#0A0F1A" />
    <rect x="98" y="38" width="8" height="8" fill="#0A0F1A" />
    <rect x="74" y="54" width="8" height="16" fill="#0A0F1A" />
    <rect x="90" y="54" width="16" height="8" fill="#0A0F1A" />
    <rect x="114" y="46" width="8" height="16" fill="#0A0F1A" />

    <rect x="22" y="74" width="16" height="8" fill="#0A0F1A" />
    <rect x="46" y="74" width="8" height="16" fill="#0A0F1A" />
    <rect x="62" y="74" width="16" height="8" fill="#0A0F1A" />
    <rect x="86" y="74" width="8" height="8" fill="#0A0F1A" />
    <rect x="102" y="74" width="16" height="16" fill="#0A0F1A" />
    <rect x="126" y="74" width="8" height="8" fill="#0A0F1A" />
    <rect x="142" y="74" width="16" height="8" fill="#0A0F1A" />
    <rect x="166" y="74" width="12" height="16" fill="#0A0F1A" />

    <rect x="22" y="98" width="8" height="16" fill="#0A0F1A" />
    <rect x="38" y="98" width="16" height="8" fill="#0A0F1A" />
    <rect x="62" y="98" width="8" height="8" fill="#0A0F1A" />
    <rect x="78" y="90" width="8" height="16" fill="#0A0F1A" />
    <rect x="94" y="98" width="16" height="8" fill="#0A0F1A" />
    <rect x="118" y="98" width="8" height="16" fill="#0A0F1A" />
    <rect x="134" y="90" width="16" height="8" fill="#0A0F1A" />
    <rect x="158" y="98" width="20" height="8" fill="#0A0F1A" />

    <rect x="22" y="122" width="16" height="8" fill="#0A0F1A" />
    <rect x="46" y="114" width="8" height="16" fill="#0A0F1A" />
    <rect x="62" y="122" width="16" height="8" fill="#0A0F1A" />
    <rect x="86" y="114" width="8" height="16" fill="#0A0F1A" />
    <rect x="102" y="122" width="16" height="8" fill="#0A0F1A" />
    <rect x="126" y="114" width="8" height="16" fill="#0A0F1A" />
    <rect x="142" y="122" width="16" height="8" fill="#0A0F1A" />
    <rect x="166" y="122" width="12" height="8" fill="#0A0F1A" />

    <rect x="74" y="138" width="8" height="16" fill="#0A0F1A" />
    <rect x="90" y="138" width="16" height="8" fill="#0A0F1A" />
    <rect x="114" y="146" width="16" height="8" fill="#0A0F1A" />
    <rect x="138" y="138" width="8" height="16" fill="#0A0F1A" />
    <rect x="154" y="138" width="24" height="8" fill="#0A0F1A" />

    <rect x="74" y="162" width="16" height="8" fill="#0A0F1A" />
    <rect x="98" y="154" width="8" height="16" fill="#0A0F1A" />
    <rect x="114" y="162" width="8" height="16" fill="#0A0F1A" />
    <rect x="130" y="162" width="16" height="8" fill="#0A0F1A" />
    <rect x="154" y="154" width="8" height="16" fill="#0A0F1A" />
    <rect x="170" y="162" width="8" height="16" fill="#0A0F1A" />

    {/* Insignia central del logo con contraste */}
    <rect x="84" y="84" width="32" height="32" fill="#2F6BFF" rx="6" />
    <path
      d="M93 103L95 99.5C94.2 98.2 93.8 96.6 93.8 95C93.8 90.6 97.4 87 101.8 87C106.2 87 109.8 90.6 109.8 95C109.8 99.4 106.2 103 101.8 103C100.3 103 98.9 102.6 97.7 101.9L93 103Z"
      fill="#ffffff"
    />
  </svg>
);

const MOCK_SESSION_DATA = {
  phoneNumber: '+52 1 55 4839 2011',
  accountName: 'Technoloqie Smart Business',
  device: 'WhatsApp Business (Android)',
  latency: '38 ms',
  battery: '94%',
  connectedAt: 'Hoy, 11:20 AM',
  messagesToday: 247,
  webhookStatus: '99.9% Operativo'
};

const ChannelComponent = () => {
  const [channelStatus, setChannelStatus] = useState('DISCONNECTED'); // 'DISCONNECTED' | 'CONNECTED'
  const [activeTab, setActiveTab] = useState('whatsapp');
  const [qrTimer, setQrTimer] = useState(60);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showDisconnectModal, setShowDisconnectModal] = useState(false);
  const [sessionInfo] = useState(MOCK_SESSION_DATA);

  // Contador regresivo para expiración de código QR
  useEffect(() => {
    let interval = null;
    if (channelStatus === 'DISCONNECTED') {
      interval = setInterval(() => {
        setQrTimer((prevTimer) => {
          if (prevTimer <= 1) {
            return 60; // Reinicio automático simulado
          }
          return prevTimer - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [channelStatus]);

  // Manejar recarga manual del código QR
  const handleRefreshQr = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setQrTimer(60);
      setIsRefreshing(false);
      toast.success('Código QR regenerado exitosamente.');
    }, 600);
  };

  // Simular conexión exitosa de WhatsApp
  const handleSimulateConnect = () => {
    setChannelStatus('CONNECTED');
    toast.success('¡Dispositivo vinculado con éxito a WhatsApp Business!');
  };

  // Abrir modal para confirmar desconexión
  const handleOpenDisconnectModal = () => {
    setShowDisconnectModal(true);
  };

  // Confirmar desconexión
  const handleConfirmDisconnect = () => {
    setChannelStatus('DISCONNECTED');
    setQrTimer(60);
    setShowDisconnectModal(false);
    toast.info('Canal de WhatsApp desconectado correctamente.');
  };

  // Enviar mensaje de prueba al bot
  const handleSendTestMessage = () => {
    toast.success(`Mensaje de prueba enviado a ${sessionInfo.phoneNumber}`);
  };

  // Selección de pestañas de canales
  const handleTabClick = (tabId) => {
    if (tabId === 'whatsapp') {
      setActiveTab('whatsapp');
    } else {
      toast.info(`El canal ${tabId.toUpperCase()} estará disponible próximamente.`);
    }
  };

  return (
    <div className="channel-page-container">
      {/* ENCABEZADO */}
      <div className="channel-header">
        <div className="channel-title-group">
          <h1>
            <FaWhatsapp style={{ color: '#25D366' }} /> Conexión de Canales
          </h1>
          <p>
            Gestiona la vinculación de tu asistente inteligente con WhatsApp y tus canales de mensajería.
          </p>
        </div>

        {/* BADGE DE ESTADO */}
        <div>
          {channelStatus === 'CONNECTED' ? (
            <div className="channel-status-pill status-connected">
              <span className="status-dot pulse" />
              <span>Conectado y Operativo</span>
            </div>
          ) : (
            <div className="channel-status-pill status-waiting">
              <span className="status-dot pulse" />
              <span>Esperando escaneo QR</span>
            </div>
          )}
        </div>
      </div>

      {/* SELECTOR DE CANALES */}
      <div className="channel-tabs-bar">
        <button
          className={`channel-tab-item ${activeTab === 'whatsapp' ? 'active' : ''}`}
          onClick={() => handleTabClick('whatsapp')}
          type="button"
        >
          <span className="tab-icon" style={{ color: '#25D366' }}>
            <FaWhatsapp />
          </span>
          <span>WhatsApp Business</span>
        </button>

        <button
          className="channel-tab-item"
          onClick={() => handleTabClick('telegram')}
          type="button"
        >
          <span className="tab-icon">
            <FaTelegramPlane />
          </span>
          <span>Telegram</span>
          <span className="tab-badge-soon">Pronto</span>
        </button>

        <button
          className="channel-tab-item"
          onClick={() => handleTabClick('instagram')}
          type="button"
        >
          <span className="tab-icon">
            <FaInstagram />
          </span>
          <span>Instagram DM</span>
          <span className="tab-badge-soon">Pronto</span>
        </button>

        <button
          className="channel-tab-item"
          onClick={() => handleTabClick('messenger')}
          type="button"
        >
          <span className="tab-icon">
            <FaFacebookMessenger />
          </span>
          <span>Messenger</span>
          <span className="tab-badge-soon">Pronto</span>
        </button>
      </div>

      {/* CONTENIDO SEGÚN ESTADO DE VINCULACIÓN */}
      {channelStatus === 'DISCONNECTED' ? (
        <div className="channel-grid-layout">
          {/* COLUMNA IZQUIERDA: CÓDIGO QR */}
          <div className="qr-card-wrapper">
            <div className="security-badge">
              <FaShieldAlt /> Cifrado de extremo a extremo
            </div>

            <div className="qr-frame">
              <div className="scan-corner corner-tl" />
              <div className="scan-corner corner-tr" />
              <div className="scan-corner corner-bl" />
              <div className="scan-corner corner-br" />
              <div className="scan-line" />
              <QrCodeGraphic />
            </div>

            <div className="qr-timer-text">
              <FiClock />
              <span>El código expira en</span>
              <span className="qr-timer-count">{qrTimer}s</span>
            </div>

            <div className="qr-actions-row">
              <button
                className="btn-qr-action btn-refresh"
                onClick={handleRefreshQr}
                type="button"
                disabled={isRefreshing}
                aria-label="Actualizar código QR"
              >
                <FiRefreshCw className={isRefreshing ? 'spin-icon' : ''} />
                <span>Actualizar QR</span>
              </button>

              <button
                className="btn-qr-action btn-simulate"
                onClick={handleSimulateConnect}
                type="button"
                aria-label="Vincular dispositivo"
              >
                <FiCheckCircle />
                <span>Vincular ahora</span>
              </button>
            </div>
          </div>

          {/* COLUMNA DERECHA: GUÍA PASO A PASO */}
          <div className="steps-card-wrapper">
            <div>
              <div className="steps-card-header">
                <h2>Vincular con WhatsApp</h2>
                <p>
                  Sigue estos pasos desde la aplicación de WhatsApp en tu dispositivo móvil.
                </p>
              </div>

              <div className="steps-list">
                <div className="step-item">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h3>Abre WhatsApp</h3>
                    <p>Inicia la app en tu teléfono (WhatsApp o WhatsApp Business).</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h3>Accede al menú</h3>
                    <p>
                      Toca <span className="step-highlight">Menú (⋮)</span> en Android o{' '}
                      <span className="step-highlight">Configuración</span> en iPhone.
                    </p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h3>Dispositivos vinculados</h3>
                    <p>
                      Selecciona <span className="step-highlight">Dispositivos vinculados</span> y
                      luego <span className="step-highlight">Vincular un dispositivo</span>.
                    </p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h3>Escanea el código QR</h3>
                    <p>Apunta la cámara de tu móvil al código QR que se muestra en esta pantalla.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="steps-info-box">
              <FiInfo className="info-box-icon" />
              <p>
                Mantén tu teléfono conectado a internet durante la primera sincronización. Las
                respuestas automáticas de tu chatbot funcionarán de forma continua 24/7.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* VISTA DE CANAL CONECTADO */
        <div className="connected-dashboard-wrapper">
          <div className="connected-hero-row">
            <div className="connected-profile-info">
              <div className="connected-avatar-badge">
                <FaWhatsapp />
              </div>
              <div className="connected-meta">
                <h2>{sessionInfo.accountName}</h2>
                <p>Número vinculado: <strong>{sessionInfo.phoneNumber}</strong></p>
              </div>
            </div>

            <div className="connected-actions">
              <button
                type="button"
                className="btn-test-message"
                onClick={handleSendTestMessage}
              >
                <FaPaperPlane /> Mensaje de prueba
              </button>
              <button
                type="button"
                className="btn-disconnect"
                onClick={handleOpenDisconnectModal}
              >
                <FiAlertCircle /> Desconectar canal
              </button>
            </div>
          </div>

          <div className="connected-metrics-grid">
            <div className="channel-metric-card">
              <div className="metric-icon-wrapper success">
                <FaSignal />
              </div>
              <div className="metric-content">
                <span>Estado del Webhook</span>
                <strong>{sessionInfo.webhookStatus}</strong>
              </div>
            </div>

            <div className="channel-metric-card">
              <div className="metric-icon-wrapper">
                <FiSmartphone />
              </div>
              <div className="metric-content">
                <span>Dispositivo</span>
                <strong>{sessionInfo.device}</strong>
              </div>
            </div>

            <div className="channel-metric-card">
              <div className="metric-icon-wrapper">
                <FaBatteryThreeQuarters />
              </div>
              <div className="metric-content">
                <span>Batería del Teléfono</span>
                <strong>{sessionInfo.battery}</strong>
              </div>
            </div>

            <div className="channel-metric-card">
              <div className="metric-icon-wrapper">
                <FiClock />
              </div>
              <div className="metric-content">
                <span>Mensajes Atendidos Hoy</span>
                <strong>{sessionInfo.messagesToday} chats</strong>
              </div>
            </div>
          </div>

          <div className="steps-info-box">
            <FiCheckCircle className="info-box-icon" style={{ color: 'var(--color-success)' }} />
            <p>
              El bot está procesando activamente conversaciones en tiempo real para WhatsApp Business.
              Cualquier mensaje entrante será atendido según las intenciones configuradas.
            </p>
          </div>
        </div>
      )}

      {/* MODAL DE CONFIRMACIÓN PARA DESCONECTAR */}
      <ModalComponent
        isOpen={showDisconnectModal}
        onClose={() => setShowDisconnectModal(false)}
        title="Desconectar WhatsApp"
      >
        <div className="disconnect-modal-content">
          <p>
            ¿Estás seguro de que deseas desconectar la sesión de <strong>{sessionInfo.phoneNumber}</strong>?
            El asistente inteligente dejará de responder mensajes automáticamente en este canal hasta que vuelvas a escanear el código QR.
          </p>
          <div className="modal-actions-row">
            <button
              type="button"
              className="btn-modal-cancel"
              onClick={() => setShowDisconnectModal(false)}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="btn-modal-confirm-danger"
              onClick={handleConfirmDisconnect}
            >
              Confirmar Desconexión
            </button>
          </div>
        </div>
      </ModalComponent>
    </div>
  );
};

export default ChannelComponent;
