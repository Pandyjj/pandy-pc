import React from 'react';
import QuickReplies from './QuickReplies.jsx';

export default function ChatMessage({ message, onAction, disabled }) {
  return <div className={`chat-message-row ${message.role}`}>
    <div className="chat-message">
      <span className="sr-only">{message.role === 'user' ? 'Вы' : 'Pandy'}:</span>
      <p>{message.text}</p>
      {message.actions?.length > 0 && <QuickReplies items={message.actions} onAction={onAction} disabled={disabled} />}
    </div>
  </div>;
}
