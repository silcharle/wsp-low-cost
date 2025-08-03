import React, { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext debe ser usado dentro de AppProvider");
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [activeConversation, setActiveConversation] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const [showChatList, setShowChatList] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setShowChatList(true);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const initialContacts = [
      {
        id: 1,
        name: "Michael Scarn",
        status: "en línea",
        lastMessage: "Hello, how are you?",
        time: "10:30",
        unreadCount: 0,
        messages: [
          {
            id: 1,
            sender: "Michael Scarn",
            content: "hello, how are you?",
            timestamp: "10:30 AM",
            isOwn: false,
          },
        ],
      },
      {
        id: 2,
        name: "Dwight Schrute",
        status: "hace 5 min",
        lastMessage: "The cia is watching me",
        time: "09:45",
        unreadCount: 0,
        messages: [
          {
            id: 2,
            sender: "Dwight Schrute",
            content: "The cia is watching me",
            timestamp: "09:45 AM",
            isOwn: false,
          },
        ],
      },
      {
        id: 3,
        name: "Pepe",
        status: "en línea",
        lastMessage: "Me rehuso a ser usado de ejemplo",
        time: "21:30",
        unreadCount: 2,
        messages: [
          {
            id: 3,
            sender: "Pepe",
            content: "No quiero ser usado de ejemplo",
            timestamp: "21:31 AM",
            isOwn: false,
          },
          {
            id: 4,
            sender: "Malvavisco",
            content: "Ya dejen de usarme de ejemplo",
            timestamp: "21:32 AM",
            isOwn: false,
          },
          {
            id: 5,
            sender: "You",
            content: "Nunca van a dejar de usarte de ejemplo",
            timestamp: "21:40 AM",
            isOwn: true,
          },
        ],
      },
    ];

    setConversations(initialContacts);
  }, []);

  const handleSelectContact = (contact) => {
    setActiveConversation(contact);
    if (isMobile) {
      setShowChatList(false);
    }
  };

  const handleDeselectContact = () => {
    setActiveConversation(null);
    if (isMobile) {
      setShowChatList(true);
    }
  };

  const handleSendMessage = (message) => {
    if (!activeConversation) return;

    const updatedConversations = conversations.map((conv) => {
      if (conv.id === activeConversation.id) {
        const newMessage = {
          id: Date.now(),
          sender: "You",
          content: message.content,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          isOwn: true,
        };

        const updatedConv = {
          ...conv,
          messages: [...(conv.messages || []), newMessage],
          lastMessage: message.content,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };

        setActiveConversation(updatedConv);
        return updatedConv;
      }
      return conv;
    });

    setConversations(updatedConversations);
  };

  const handleDeleteMessage = (messageId) => {
    if (!activeConversation) return;

    const updatedConversations = conversations.map((conv) => {
      if (conv.id === activeConversation.id) {
        const filteredMessages = conv.messages.filter(
          (msg) => msg.id !== messageId
        );

        const lastMessage =
          filteredMessages.length > 0
            ? filteredMessages[filteredMessages.length - 1].content
            : "Sin mensajes";

        const lastTime =
          filteredMessages.length > 0
            ? filteredMessages[filteredMessages.length - 1].timestamp
            : "";

        const updatedConv = {
          ...conv,
          messages: filteredMessages,
          lastMessage: lastMessage,
          time: lastTime,
        };

        setActiveConversation(updatedConv);
        return updatedConv;
      }
      return conv;
    });

    setConversations(updatedConversations);
  };

  const value = {
    activeConversation,
    setActiveConversation,
    conversations,
    setConversations,
    isMobile,
    showChatList,
    setShowChatList,
    handleSelectContact,
    handleSendMessage,
    handleDeleteMessage,
    handleDeselectContact,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
