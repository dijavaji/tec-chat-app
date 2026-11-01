import React, {useState, useEffect, useRef} from 'react';
import Stomp from 'stompjs';
import Sockjs from 'sockjs-client';
import { v4 as uuidv4 } from 'uuid';
import { Widget, addResponseMessage, toggleWidget, toggleMsgLoader, renderCustomComponent} from 'react-multiple-chat-widget';
import { API_SERVER_BACKEND, AUDIT_APP, APP_NAME, AUDIT_MESSAGE_ROLE } from "../../utils/tec-chat.constants";
import AuditService from '../../services/audit.service';

import 'react-multiple-chat-widget/lib/styles.css';


import './ChatBoxComponent.css'

const API_SERVER_SOCKET = API_SERVER_BACKEND.HOST_MESSAGE + '/ws';

const ChatBoxComponent = () => {

  //const [chatToggle, setChatToggle] = useState(false);
  const [stompCLient, setStompCLient] = useState(null);
  const [messageId] = useState(uuidv4());
  const [nickName, setNickName] = useState('usuario');
  const [isChatEnded, setIsChatEnded] = useState(false);

  const conversationHistoryRef = useRef([]);
  const startedAtRef = useRef(new Date().toISOString());
  const stompClientRef = useRef(null);

  useEffect(() => {
   //addResponseMessage('Welcome to this **awesome** chat!');
   const chatOpen = document.querySelector('.rcw-conversation-container') !== null;
   if(!chatOpen){
      toggleWidget(messageId); // Abre el widget al montar el componente
   }

   const socket = new Sockjs(API_SERVER_SOCKET);//new Sockjs('http://127.0.0.1:8081/ws');
   const client = Stomp.over(socket);
   client.connect({},()=>{
     client.subscribe('/topic/messages', (message)=>{
       const receivedMessages = JSON.parse(message.body);
       console.log(receivedMessages);
       //addResponseMessage((prevMessages)=> [...prevMessages, receivedMessages]);
       toggleMsgLoader(messageId);
       addResponseMessage(messageId, receivedMessages.text);

       // Registrar mensaje del asistente en el historial para auditoría
       conversationHistoryRef.current.push({
         messageId: receivedMessages.id || uuidv4(),
         role: AUDIT_MESSAGE_ROLE.ASSISTANT,
         content: receivedMessages.text,
         occurredAt: new Date().toISOString()
       });
     });
   });
   setStompCLient(client);
   stompClientRef.current = client;
   return () =>{
     if (client && client.connected) {
       client.disconnect();
     }
   };

 }, [messageId]);

  const handleNewUserMessage = async (newMessage) => {
    //console.log(`New message incoming! ${newMessage}`);
    // Now send the message throught the backend API
    try{
      if (isChatEnded) {
        addResponseMessage(messageId, 'Esta conversación ya ha finalizado.');
        return;
      }

      const trimmedMessage = newMessage.trim();

      // Detectar comando de cierre como /end
      if (trimmedMessage.toLowerCase() === '/end') {
        setIsChatEnded(true);
        const endedAt = new Date().toISOString();

        const auditData = {
          chatId: messageId,
          assistantId: APP_NAME || AUDIT_APP.DEFAULT_ASSISTANT_ID,
          startedAt: startedAtRef.current,
          endedAt: endedAt,
          messages: [...conversationHistoryRef.current]
        };

        toggleMsgLoader(messageId);
        try {
          await AuditService.sendConversationAudit(auditData);
          toggleMsgLoader(messageId);
          addResponseMessage(messageId, 'Conversación finalizada y auditada con éxito.');
        } catch (auditErr) {
          toggleMsgLoader(messageId);
          console.error('Error al registrar auditoría:', auditErr);
          addResponseMessage(messageId, 'La conversación ha finalizado, pero ocurrió un problema al guardar la auditoría.');
        }

        return;
      }

      // Registrar mensaje del usuario en el historial
      conversationHistoryRef.current.push({
        messageId: uuidv4(),
        role: AUDIT_MESSAGE_ROLE.USER,
        content: newMessage,
        occurredAt: new Date().toISOString()
      });

      if (newMessage.toLowerCase().includes('info')) {
      renderCustomComponent(CustomCard, {
        title: 'Información',
        description: 'Aquí tienes los detalles que pediste.',
        onClick: () => alert('Información adicional mostrada.'),
      });
    } else {
      // Simular respuesta de la API (reemplazar con llamada real a sendMessageToAPI)
      toggleMsgLoader(messageId);
      const chatMessage = {
        id:messageId,
        displayName:nickName,
        text: newMessage,
        assistantName:APP_NAME,
        createdBy:AUDIT_APP.CREATE_BY
      };

      const activeClient = stompClientRef.current || stompCLient;
      if (activeClient) {
        activeClient.send('/app/chat', {}, JSON.stringify(chatMessage));
      }
      //console.log(`responde api ${response}`);
      //addResponseMessage(response);
    }

    }catch(e){
      console.error('error',e);
      toggleMsgLoader(messageId);
      addResponseMessage(messageId, e.message);
      //console.log(JSON.stringify(e.message));
      //const resMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
    }
  };

  const getCustomLauncher = (handleToggle) =>{
    //console.log(handleToggle);
    return <button onClick={handleToggle}>This is my launcher component!</button>
  }

  return (
    <div className="chat-widget-container">
      <Widget chatId={messageId} fullScreenMode={true}  showCloseButton={false} autofocus={true}
        subtitle="Estamos aqu&#237; para ayudarte"
        title="Soporte en vivo"
        handleNewUserMessage={handleNewUserMessage}/>
    </div>
  )
}

const CustomCard = ({ title, description, onClick }) => {
  return (
    <div className='card'>
      <h4>{title}</h4>
      <p>{description}</p>
      <button onClick={onClick}>Ver detalles</button>
    </div>
  );
};

export default ChatBoxComponent
