import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, RotateCcw, Send, Trash2, X } from 'lucide-react';
import ChatMessage from './ChatMessage.jsx';
import QuickReplies from './QuickReplies.jsx';
import { CHAT_RULES, QUICK_TOPICS } from '../../data/chatRules.js';
import {
  BUDGET_OPTIONS, EXTRA_OPTIONS, OFFICE_RESOLUTION_OPTIONS, RESOLUTION_OPTIONS, TASK_OPTIONS
} from '../../data/pcRecommendationRules.js';
import { buildPcRecommendation, getChatResponse } from '../../utils/chat.js';

const STORAGE_KEY = 'pandy-chat-session-v1';
const WELCOME = {
  id: 'welcome',
  role: 'bot',
  text: 'Привет! Я Pandy — виртуальный помощник PANDY PC. Помогу подобрать компьютер, расскажу про апгрейд, сроки и стоимость.',
  actions: QUICK_TOPICS
};
let messageCounter = 0;
const makeMessage = (role, text, actions) => ({ id: `${Date.now()}-${messageCounter++}`, role, text, actions });

function loadSession() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    if (saved?.messages?.length) return saved;
  } catch { /* sessionStorage может быть недоступен */ }
  return { messages: [WELCOME], mode: 'idle', step: null, answers: {}, recommendation: null };
}

function BuilderControls({ step, answers, onChoose, onExtra, onFinish, disabled }) {
  let options = [];
  if (step === 'task') options = TASK_OPTIONS;
  if (step === 'budget') options = BUDGET_OPTIONS;
  if (step === 'resolution') options = answers.task === 'Учёба и работа' ? OFFICE_RESOLUTION_OPTIONS : RESOLUTION_OPTIONS;
  if (step === 'extras') options = EXTRA_OPTIONS;
  if (!options.length) return null;
  return <div className="builder-controls">
    <QuickReplies
      items={options}
      onAction={step === 'extras' ? onExtra : onChoose}
      disabled={disabled}
      selected={step === 'extras' ? answers.extras || [] : []}
      multi={step === 'extras'}
    />
    {step === 'extras' && <button className="chat-finish" type="button" disabled={disabled || !answers.extras?.length} onClick={onFinish}>
      Получить рекомендацию <ArrowUp />
    </button>}
  </div>;
}

export default function ChatWidget({ open, onOpenChange, onRequest }) {
  const initial = useRef(loadSession()).current;
  const [messages, setMessages] = useState(initial.messages);
  const [mode, setMode] = useState(initial.mode);
  const [step, setStep] = useState(initial.step);
  const [answers, setAnswers] = useState(initial.answers || {});
  const [recommendation, setRecommendation] = useState(initial.recommendation || null);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const titleRef = useRef(null);
  const openerRef = useRef(null);
  const previousFocusRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ messages, mode, step, answers, recommendation })); } catch { /* без сохранения чат продолжает работать */ }
  }, [messages, mode, step, answers, recommendation]);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement;
    const focusTimer = window.setTimeout(() => {
      if (inputRef.current && !inputRef.current.disabled) inputRef.current.focus();
      else titleRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(focusTimer);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, step, open]);

  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape' && open) closeChat(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const closeChat = () => {
    onOpenChange(false);
    window.setTimeout(() => (previousFocusRef.current || openerRef.current)?.focus(), 0);
  };

  const append = message => setMessages(current => [...current, message]);
  const respond = (text, actions, delay = 650) => {
    if (typing) return;
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      append(makeMessage('bot', text, actions));
      setTyping(false);
    }, delay);
  };

  const scrollTo = id => {
    closeChat();
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const startBuilder = preset => {
    const task = preset === 'gaming' ? 'Игры' : preset === 'work' ? 'Учёба и работа' : null;
    const nextStep = task ? 'budget' : 'task';
    setMode('pc-builder');
    setStep(nextStep);
    setAnswers(task ? { task } : {});
    setRecommendation(null);
    append(makeMessage('bot', task ? `Начинаем подбор для задачи «${task}». Какой примерно бюджет вы рассматриваете?` : 'Для чего в основном нужен компьютер?'));
  };

  const cancelBuilder = () => {
    setMode('regular-chat');
    setStep(null);
    setAnswers({});
    append(makeMessage('bot', 'Подбор отменён. Выберите тему или напишите вопрос.', QUICK_TOPICS));
  };

  const chooseBuilder = value => {
    if (typing) return;
    append(makeMessage('user', value));
    if (step === 'task') {
      setAnswers(current => ({ ...current, task: value }));
      setStep('budget');
      append(makeMessage('bot', 'Какой примерно бюджет вы рассматриваете?'));
    } else if (step === 'budget') {
      setAnswers(current => ({ ...current, budget: value }));
      setStep('resolution');
      append(makeMessage('bot', 'Какое разрешение монитора планируется использовать?'));
    } else if (step === 'resolution') {
      setAnswers(current => ({ ...current, resolution: value }));
      setStep('extras');
      append(makeMessage('bot', 'Что ещё нужно учесть? Можно выбрать несколько вариантов.'));
    }
  };

  const toggleExtra = value => {
    setAnswers(current => {
      const selected = current.extras || [];
      if (value === 'Ничего дополнительного') return { ...current, extras: selected.includes(value) ? [] : [value] };
      const withoutNone = selected.filter(item => item !== 'Ничего дополнительного');
      return { ...current, extras: withoutNone.includes(value) ? withoutNone.filter(item => item !== value) : [...withoutNone, value] };
    });
  };

  const finishBuilder = () => {
    const result = buildPcRecommendation(answers);
    append(makeMessage('user', 'Получить рекомендацию'));
    append(makeMessage('bot', result.message, [
      { label: 'Открыть форму заявки', action: 'open-result-request' },
      { label: 'Посмотреть готовые сборки', action: 'scroll-builds' },
      { label: 'Начать подбор заново', action: 'builder' }
    ]));
    setRecommendation(result);
    setMode('result');
    setStep(null);
  };

  const handleAction = (action, label = '') => {
    if (typing) return;
    if (action.startsWith('builder')) {
      append(makeMessage('user', label || 'Подобрать ПК'));
      startBuilder(action === 'builder-gaming' ? 'gaming' : action === 'builder-work' ? 'work' : null);
      return;
    }
    if (action === 'operator' || action.startsWith('topic-')) {
      append(makeMessage('user', label));
      const id = action === 'operator' ? 'operator' : action.replace('topic-', '');
      const rule = CHAT_RULES.find(item => item.id === id);
      if (rule) respond(rule.text, rule.actions);
      return;
    }
    if (action === 'show-topics') { append(makeMessage('bot', 'Выберите тему или напишите свой вопрос.', QUICK_TOPICS)); return; }
    if (action === 'open-result-request') { closeChat(); onRequest(recommendation?.formText || 'Рекомендация Pandy'); return; }
    if (action === 'open-request-upgrade') { closeChat(); onRequest('Апгрейд существующего компьютера'); return; }
    if (action === 'open-request') { closeChat(); onRequest('Вопрос виртуальному помощнику Pandy'); return; }
    if (action === 'scroll-builds') scrollTo('builds');
    if (action === 'scroll-selector') scrollTo('selector');
    if (action === 'scroll-faq') scrollTo('faq');
    if (action === 'scroll-upgrade') scrollTo('upgrade');
  };

  const submit = event => {
    event.preventDefault();
    const value = input.trim().slice(0, 500);
    if (!value || typing || mode === 'pc-builder') return;
    setInput('');
    setMode('regular-chat');
    append(makeMessage('user', value));
    const response = getChatResponse(value);
    respond(response.text, response.actions);
  };

  const clearChat = () => {
    window.clearTimeout(timerRef.current);
    setMessages([WELCOME]);
    setMode('idle');
    setStep(null);
    setAnswers({});
    setRecommendation(null);
    setTyping(false);
    setConfirmClear(false);
    try { sessionStorage.removeItem(STORAGE_KEY); } catch { /* no-op */ }
  };

  return <>
    {!open && <button ref={openerRef} className="chat-launcher" type="button" aria-label="Открыть виртуального помощника Pandy" onClick={() => onOpenChange(true)}>
      <img src="/assets/pandy-logo.webp" alt="" width="28" height="28" /><span>Задать вопрос</span>
    </button>}
    {open && <section className="chat-window" role="dialog" aria-modal="true" aria-labelledby="pandy-chat-title">
      <header className="chat-header">
        <img src="/assets/pandy-logo.webp" alt="" width="38" height="38" />
        <div><h2 id="pandy-chat-title" ref={titleRef} tabIndex="-1">Pandy</h2><p><span /> Виртуальный помощник</p></div>
        <button type="button" aria-label="Закрыть чат" onClick={closeChat}><X /></button>
      </header>
      <div className="chat-toolbar">
        {mode === 'pc-builder' && <button type="button" onClick={cancelBuilder}>Отменить подбор</button>}
        {mode === 'result' && <button type="button" onClick={() => startBuilder(null)}><RotateCcw /> Новый подбор</button>}
        <button type="button" className="clear-chat" onClick={() => setConfirmClear(true)}><Trash2 /> Очистить диалог</button>
      </div>
      {confirmClear && <div className="clear-confirm" role="alert"><span>Очистить весь диалог?</span><button type="button" onClick={clearChat}>Очистить</button><button type="button" onClick={() => setConfirmClear(false)}>Отмена</button></div>}
      <div className="chat-messages" ref={listRef} aria-live="polite" aria-busy={typing}>
        {messages.map(message => <ChatMessage key={message.id} message={message} onAction={handleAction} disabled={typing} />)}
        {typing && <div className="chat-typing"><i /><i /><i /><span>Pandy печатает…</span></div>}
        {mode === 'pc-builder' && <BuilderControls step={step} answers={answers} onChoose={chooseBuilder} onExtra={toggleExtra} onFinish={finishBuilder} disabled={typing} />}
      </div>
      <form className="chat-input" onSubmit={submit}>
        <label className="sr-only" htmlFor="pandy-message">Сообщение для Pandy</label>
        <input id="pandy-message" ref={inputRef} value={input} onChange={event => setInput(event.target.value.slice(0, 500))} maxLength="500" placeholder={mode === 'pc-builder' ? 'Выберите вариант выше…' : 'Напишите вопрос…'} disabled={typing || mode === 'pc-builder'} />
        <button type="submit" aria-label="Отправить сообщение" disabled={!input.trim() || typing || mode === 'pc-builder'}><Send /></button>
      </form>
    </section>}
  </>;
}
