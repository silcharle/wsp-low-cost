import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftPanel from "../panels/LeftPanel";
import ConversationPanel from "../panels/ConversationPanel";
import { useAppContext } from "../context/AppContext";
import { useEscapeKey } from "../hooks/useEscapeKey";
import styles from "./ConversationPage.module.css";

const ConversationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    conversations,
    activeConversation,
    setActiveConversation,
    isMobile,
    showChatList,
    handleSelectContact,
    handleSendMessage,
    handleDeleteMessage,
    handleDeselectContact,
  } = useAppContext();

  const handleEscapePress = React.useCallback(() => {
    console.log(
      "ESC presionado en ConversationPage, activeConversation:",
      activeConversation
    );

    handleDeselectContact();

    console.log("Navegando desde ConversationPage hacia: /chats");
    navigate("/chats", { replace: true });
  }, [activeConversation, handleDeselectContact, navigate]);

  useEscapeKey(handleEscapePress);

  React.useEffect(() => {
    if (id && conversations.length > 0) {
      const conversationId = parseInt(id);
      const conversation = conversations.find(
        (conv) => conv.id === conversationId
      );
      if (conversation) {
        if (!activeConversation || activeConversation.id !== conversationId) {
          setActiveConversation(conversation);
        }
      }
    }
  }, [id, conversations, activeConversation, setActiveConversation]);

  if (isMobile) {
    return (
      <div className={styles.conversationPage}>
        {showChatList && (
          <LeftPanel
            onSelectContact={handleSelectContact}
            conversations={conversations}
          />
        )}
        {!showChatList && activeConversation && (
          <ConversationPanel
            activeConversation={activeConversation}
            onSendMessage={handleSendMessage}
            onDeleteMessage={handleDeleteMessage}
          />
        )}
        {!showChatList && !activeConversation && (
          <div className={styles.emptyState}>
            <h3>WhatsApp para Windows</h3>
            <p>Envía y recibe mensajes sin mantener tu teléfono conectado.</p>
            <p>
              Usa Whatsapp en hasta 4 dispositivos vinculados y 1 teléfono a la
              vez.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={styles.conversationPage}>
      <LeftPanel
        onSelectContact={handleSelectContact}
        conversations={conversations}
      />
      {activeConversation ? (
        <ConversationPanel
          activeConversation={activeConversation}
          onSendMessage={handleSendMessage}
          onDeleteMessage={handleDeleteMessage}
        />
      ) : (
        <div className={styles.emptyState}>
          <h3>WhatsApp para Windows</h3>
          <p>Envía y recibe mensajes sin mantener tu teléfono conectado.</p>
          <p>
            Usa Whatsapp en hasta 4 dispositivos vinculados y 1 teléfono a la
            vez.
          </p>
        </div>
      )}
    </div>
  );
};

export default ConversationPage;
