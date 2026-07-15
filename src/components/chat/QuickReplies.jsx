import React from 'react';

export default function QuickReplies({ items, onAction, disabled, selected = [], multi = false }) {
  return <div className="chat-chips" aria-label="Варианты ответа">
    {items.map(item => {
      const value = typeof item === 'string' ? item : item.action;
      const label = typeof item === 'string' ? item : item.label;
      const active = selected.includes(value);
      return <button
        className={`chat-chip ${active ? 'is-selected' : ''}`}
        type="button"
        key={`${value}-${label}`}
        aria-pressed={multi ? active : undefined}
        disabled={disabled}
        onClick={() => onAction(value, label)}
      >{label}</button>;
    })}
  </div>;
}
