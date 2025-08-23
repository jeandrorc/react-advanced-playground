import React, { useState, useCallback, useEffect, useRef } from 'react';

interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  lastSeen?: Date;
}

interface Message {
  id: string;
  text: string;
  userId: string;
  timestamp: Date;
  type: 'text' | 'image' | 'file';
  status: 'sent' | 'delivered' | 'read';
}

interface ChatProps {
  currentUser?: User;
  users?: User[];
  messages?: Message[];
}

const Chat: React.FC<ChatProps> = ({
  currentUser: initialCurrentUser,
  users: initialUsers,
  messages: initialMessages,
}) => {
  const [currentUser] = useState<User>(
    initialCurrentUser || {
      id: '1',
      name: 'Você',
      avatar: '👤',
      status: 'online',
    }
  );

  const [users] = useState<User[]>(
    initialUsers || [
      { id: '1', name: 'Você', avatar: '👤', status: 'online' },
      { id: '2', name: 'João Silva', avatar: '👨‍💼', status: 'online' },
      { id: '3', name: 'Maria Santos', avatar: '👩‍💻', status: 'away' },
      {
        id: '4',
        name: 'Pedro Costa',
        avatar: '👨‍🎨',
        status: 'offline',
        lastSeen: new Date(Date.now() - 300000),
      },
      { id: '5', name: 'Ana Oliveira', avatar: '👩‍🏫', status: 'online' },
    ]
  );

  const [messages, setMessages] = useState<Message[]>(
    initialMessages || [
      {
        id: '1',
        text: 'Olá! Como você está?',
        userId: '2',
        timestamp: new Date(Date.now() - 600000),
        type: 'text',
        status: 'read',
      },
      {
        id: '2',
        text: 'Oi! Tudo bem, obrigado! E você?',
        userId: '1',
        timestamp: new Date(Date.now() - 500000),
        type: 'text',
        status: 'read',
      },
      {
        id: '3',
        text: 'Ótimo! Estou trabalhando em um novo projeto React.',
        userId: '2',
        timestamp: new Date(Date.now() - 400000),
        type: 'text',
        status: 'read',
      },
      {
        id: '4',
        text: 'Que legal! Pode me contar mais sobre?',
        userId: '1',
        timestamp: new Date(Date.now() - 300000),
        type: 'text',
        status: 'read',
      },
    ]
  );

  const [newMessage, setNewMessage] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(users[1]);
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll para a última mensagem
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Simula digitação
  useEffect(() => {
    if (isTyping) {
      const timer = setTimeout(() => setIsTyping(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isTyping]);

  // Envia uma mensagem
  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim() || !selectedUser) return;

      const newMsg: Message = {
        id: Date.now().toString(),
        text: text.trim(),
        userId: currentUser.id,
        timestamp: new Date(),
        type: 'text',
        status: 'sent',
      };

      setMessages(prev => [...prev, newMsg]);
      setNewMessage('');

      // Simula resposta automática
      setTimeout(
        () => {
          const autoReply: Message = {
            id: (Date.now() + 1).toString(),
            text: `Resposta automática para: "${text.trim()}"`,
            userId: selectedUser.id,
            timestamp: new Date(),
            type: 'text',
            status: 'delivered',
          };
          setMessages(prev => [...prev, autoReply]);
        },
        1000 + Math.random() * 2000
      );

      // Simula status de entrega
      setTimeout(() => {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === newMsg.id ? { ...msg, status: 'delivered' } : msg
          )
        );
      }, 500);

      // Simula status de leitura
      setTimeout(() => {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === newMsg.id ? { ...msg, status: 'read' } : msg
          )
        );
      }, 1500);
    },
    [currentUser.id, selectedUser]
  );

  // Handler de submit
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      sendMessage(newMessage);
    },
    [newMessage, sendMessage]
  );

  // Handler de digitação
  const handleTyping = useCallback(() => {
    if (!isTyping) {
      setIsTyping(true);
    }
  }, [isTyping]);

  // Filtra mensagens por usuário selecionado
  const filteredMessages = messages.filter(
    msg => msg.userId === currentUser.id || msg.userId === selectedUser?.id
  );

  // Renderiza uma mensagem
  const renderMessage = useCallback(
    (message: Message) => {
      const isOwnMessage = message.userId === currentUser.id;
      const user = users.find(u => u.id === message.userId);

      if (!user) return null;

      return (
        <div
          key={message.id}
          className={`message ${isOwnMessage ? 'own' : 'other'}`}
        >
          <div className="message-avatar">{user.avatar}</div>
          <div className="message-content">
            <div className="message-header">
              <span className="message-author">{user.name}</span>
              <span className="message-time">
                {message.timestamp.toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
            <div className="message-text">{message.text}</div>
            {isOwnMessage && (
              <div className="message-status">
                {message.status === 'sent' && '✓'}
                {message.status === 'delivered' && '✓✓'}
                {message.status === 'read' && '✓✓'}
              </div>
            )}
          </div>
        </div>
      );
    },
    [currentUser.id, users]
  );

  return (
    <div className="chat-container">
      <div className="chat-sidebar">
        <div className="sidebar-header">
          <h3>Conversas</h3>
          <div className="current-user">
            <span className="user-avatar">{currentUser.avatar}</span>
            <span className="user-name">{currentUser.name}</span>
            <span className={`status-indicator ${currentUser.status}`} />
          </div>
        </div>

        <div className="users-list">
          {users
            .filter(user => user.id !== currentUser.id)
            .map(user => (
              <div
                key={user.id}
                className={`user-item ${selectedUser?.id === user.id ? 'selected' : ''}`}
                onClick={() => setSelectedUser(user)}
              >
                <span className="user-avatar">{user.avatar}</span>
                <div className="user-info">
                  <span className="user-name">{user.name}</span>
                  <span className={`user-status ${user.status}`}>
                    {user.status === 'online' && 'Online'}
                    {user.status === 'away' && 'Ausente'}
                    {user.status === 'offline' &&
                      `Visto por último ${user.lastSeen?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`}
                  </span>
                </div>
                <span className={`status-dot ${user.status}`} />
              </div>
            ))}
        </div>
      </div>

      <div className="chat-main">
        {selectedUser ? (
          <>
            <div className="chat-header">
              <div className="chat-user-info">
                <span className="user-avatar">{selectedUser.avatar}</span>
                <div>
                  <h3>{selectedUser.name}</h3>
                  <span className={`user-status ${selectedUser.status}`}>
                    {selectedUser.status === 'online' && 'Online'}
                    {selectedUser.status === 'away' && 'Ausente'}
                    {selectedUser.status === 'offline' && 'Offline'}
                  </span>
                </div>
              </div>
              {isTyping && (
                <div className="typing-indicator">
                  {selectedUser.name} está digitando...
                </div>
              )}
            </div>

            <div className="messages-container">
              {filteredMessages.map(renderMessage)}
              <div ref={messagesEndRef} />
            </div>

            <form className="message-input" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="text"
                value={newMessage}
                onChange={e => setNewMessage(e.target.value)}
                onKeyPress={handleTyping}
                placeholder="Digite sua mensagem..."
                disabled={!selectedUser}
              />
              <button
                type="submit"
                disabled={!newMessage.trim() || !selectedUser}
              >
                Enviar
              </button>
            </form>
          </>
        ) : (
          <div className="no-chat-selected">
            <h3>Selecione uma conversa para começar</h3>
            <p>Escolha um usuário da lista para iniciar uma conversa</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .chat-container {
          display: flex;
          height: 600px;
          max-width: 1000px;
          margin: 0 auto;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          overflow: hidden;
          background: white;
        }

        .chat-sidebar {
          width: 300px;
          border-right: 1px solid #e5e7eb;
          background: #f9fafb;
          display: flex;
          flex-direction: column;
        }

        .sidebar-header {
          padding: 20px;
          border-bottom: 1px solid #e5e7eb;
          background: white;
        }

        .sidebar-header h3 {
          margin: 0 0 16px 0;
          color: #374151;
          font-size: 18px;
        }

        .current-user {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-avatar {
          font-size: 24px;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f3f4f6;
          border-radius: 50%;
        }

        .user-name {
          font-weight: 500;
          color: #374151;
        }

        .status-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .status-indicator.online {
          background: #10b981;
        }
        .status-indicator.away {
          background: #f59e0b;
        }
        .status-indicator.offline {
          background: #6b7280;
        }

        .users-list {
          flex: 1;
          overflow-y: auto;
        }

        .user-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 20px;
          cursor: pointer;
          transition: background-color 0.2s ease;
          border-bottom: 1px solid #f3f4f6;
        }

        .user-item:hover {
          background-color: #f3f4f6;
        }

        .user-item.selected {
          background-color: #eff6ff;
          border-right: 3px solid #3b82f6;
        }

        .user-info {
          flex: 1;
          min-width: 0;
        }

        .user-status {
          font-size: 12px;
          color: #6b7280;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .status-dot.online {
          background: #10b981;
        }
        .status-dot.away {
          background: #f59e0b;
        }
        .status-dot.offline {
          background: #6b7280;
        }

        .chat-main {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .chat-header {
          padding: 20px;
          border-bottom: 1px solid #e5e7eb;
          background: white;
        }

        .chat-user-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .chat-user-info h3 {
          margin: 0;
          color: #374151;
        }

        .typing-indicator {
          margin-top: 8px;
          font-size: 14px;
          color: #6b7280;
          font-style: italic;
        }

        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .message {
          display: flex;
          gap: 12px;
          max-width: 70%;
        }

        .message.own {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .message-content {
          background: #f3f4f6;
          padding: 12px 16px;
          border-radius: 18px;
          position: relative;
        }

        .message.own .message-content {
          background: #3b82f6;
          color: white;
        }

        .message-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }

        .message-author {
          font-size: 12px;
          font-weight: 500;
          color: #6b7280;
        }

        .message.own .message-author {
          color: rgba(255, 255, 255, 0.8);
        }

        .message-time {
          font-size: 11px;
          color: #9ca3af;
        }

        .message.own .message-time {
          color: rgba(255, 255, 255, 0.7);
        }

        .message-text {
          line-height: 1.4;
        }

        .message-status {
          position: absolute;
          bottom: -16px;
          right: 0;
          font-size: 12px;
          color: #6b7280;
        }

        .message-input {
          display: flex;
          gap: 12px;
          padding: 20px;
          border-top: 1px solid #e5e7eb;
          background: white;
        }

        .message-input input {
          flex: 1;
          padding: 12px 16px;
          border: 1px solid #e5e7eb;
          border-radius: 24px;
          font-size: 14px;
          outline: none;
        }

        .message-input input:focus {
          border-color: #3b82f6;
        }

        .message-input button {
          padding: 12px 24px;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 24px;
          font-size: 14px;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .message-input button:hover:not(:disabled) {
          background: #2563eb;
        }

        .message-input button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .no-chat-selected {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          text-align: center;
        }

        .no-chat-selected h3 {
          margin: 0 0 8px 0;
          color: #374151;
        }

        @media (max-width: 768px) {
          .chat-container {
            flex-direction: column;
            height: auto;
            max-height: 80vh;
          }

          .chat-sidebar {
            width: 100%;
            max-height: 200px;
          }

          .message {
            max-width: 85%;
          }
        }
      `}</style>
    </div>
  );
};

export default Chat;
