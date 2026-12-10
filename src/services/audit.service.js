import axios from "axios";
import { API_SERVER_BACKEND, AUDIT_APP } from "../utils/tec-chat.constants";

const AUDIT_REST_API_URL = API_SERVER_BACKEND.HOST_AUDIT + API_SERVER_BACKEND.AUDIT_CONVERSATIONS;

class AuditService {
  /**
   * Envia el historial de la conversacion para su auditoria.
   * @param {Object} auditData
   * @param {string} auditData.chatId
   * @param {string} auditData.assistantId
   * @param {string} auditData.startedAt
   * @param {string} auditData.endedAt
   * @param {Array<{messageId: string, role: string, content: string, occurredAt: string}>} auditData.messages
   */
  sendConversationAudit = async (auditData) => {
    try {
      const response = await axios.post(AUDIT_REST_API_URL, auditData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${AUDIT_APP.BEARER_TOKEN}`
        }
      });
      return response.data;
    } catch (err) {
      console.error("Error al enviar auditoria:", (err.response && err.response.data) || err.message);
      throw err;
    }
  };
}

const auditService = new AuditService();
export default auditService;
