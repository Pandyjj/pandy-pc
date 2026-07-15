import React, { useEffect, useState } from 'react';
import {
  ArrowRight, BadgeDollarSign, Bot, Check, CheckCircle2, ChevronRight,
  CircleGauge, Cpu, Mail, Menu, Monitor, Phone, Send, ShieldCheck, ChevronDown,
  SlidersHorizontal, Sparkles, Wrench, X
} from 'lucide-react';
import ChatWidget from './components/chat/ChatWidget.jsx';

const contacts = { phone: '+7 (900) 000-00-00', email: 'hello@pandy-pc.ru' };

const services = [
  { title: 'Сборка ПК с нуля', text: 'Подберём совместимые комплектующие и аккуратно соберём компьютер под бюджет и задачи.' },
  { title: 'Апгрейд компьютера', text: 'Найдём слабое место и ускорим систему без бессмысленной замены исправных деталей.' },
  { title: 'Диагностика и тесты', text: 'Проверим температуры, стабильность и состояние компонентов, подготовим понятный результат.' }
];

const builds = [
  { badge: 'Для старта', title: 'PANDY START', price: 'от 45 000 ₽', icon: Monitor, image: '/assets/pandy-start.webp', alt: 'Компактный компьютер PANDY START для учёбы и работы', tone: 'start', specs: ['Учёба и браузер', 'Повседневная работа', 'Тихая система'] },
  { badge: 'Оптимальный выбор', title: 'PANDY GAMING', price: 'от 85 000 ₽', icon: Cpu, image: '/assets/pandy-gaming.webp', alt: 'Игровой компьютер PANDY GAMING с зелёной подсветкой', tone: 'gaming', featured: true, specs: ['Игры в Full HD', 'Запас для апгрейда', 'Стресс-тест системы'] },
  { badge: 'Высокая мощность', title: 'PANDY PRO', price: 'от 145 000 ₽', icon: Sparkles, image: '/assets/pandy-pro.webp', alt: 'Премиальный компьютер PANDY PRO с жидкостным охлаждением', tone: 'pro', specs: ['Игры в 2K и 4K', 'Монтаж и 3D', 'Мощное охлаждение'] }
];

const advantages = [
  { icon: BadgeDollarSign, title: 'Честная цена', text: 'Показываем стоимость каждой детали и не добавляем ненужные услуги.' },
  { icon: ShieldCheck, title: 'Полная проверка', text: 'Тестируем процессор, видеокарту, память, накопители и температуры.' },
  { icon: Wrench, title: 'Понятный подход', text: 'Объясняем выбор компонентов простыми словами и без давления.' }
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Услуги', 'services'], ['Сборки', 'builds'], ['Подбор ПК', 'selector'], ['Как работаем', 'process'], ['Контакты', 'contacts']];
  return <header className="header">
    <nav className="nav" aria-label="Основная навигация">
      <a className="logo" href="#top" onClick={() => setOpen(false)} aria-label="PANDY PC — наверх"><img src="/assets/pandy-logo.webp" alt="Логотип PANDY PC" width="34" height="34" /> PANDY <span>PC</span></a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} onClick={() => setOpen(v => !v)}>{open ? <X /> : <Menu />}</button>
      <div className={`navlinks ${open ? 'is-open' : ''}`}>
        {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#selector" onClick={() => setOpen(false)}>Подобрать ПК</a>
      </div>
    </nav>
  </header>;
}

function PcCheck() {
  return <figure className="hero-media">
    <img src="/assets/hero-pc.webp" alt="Современный игровой компьютер PANDY PC в чёрном корпусе" width="1536" height="1024" fetchPriority="high" />
    <figcaption className="hero-check"><span>PC CHECK</span><b><Check /> Система готова</b></figcaption>
  </figure>;
}

function Hero({ onChatOpen }) {
  return <section className="hero section" id="top">
    <PcCheck />
    <div className="hero-copy"><div className="tag"><span /> Собираем как себе</div>
      <h1>Твой мощный ПК.<br /><em>Без переплат.</em></h1>
      <p>Подберём, соберём и проверим компьютер под твои задачи и бюджет. Каждое решение объясним простыми словами.</p>
      <div className="actions"><a className="btn primary" href="#selector"><SlidersHorizontal /> Подобрать ПК <ArrowRight /></a><button className="btn secondary" type="button" onClick={onChatOpen}><Bot /> Задать вопрос</button></div>
      <div className="trust"><span><CheckCircle2 /> Без скрытых доплат</span><span><CheckCircle2 /> Полное тестирование</span></div>
    </div>
  </section>;
}

function Advantages() {
  return <section className="section block" aria-labelledby="advantages-title"><p className="eyebrow">ПОЧЕМУ МЫ</p><h2 id="advantages-title">Техника без неприятных сюрпризов</h2><div className="cards three">{advantages.map(({ icon: Icon, title, text }) => <article className="info-card" key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>)}</div></section>;
}

function Services() {
  return <section id="services" className="section split block"><div><p className="eyebrow">УСЛУГИ</p><h2>От идеи до готового компьютера</h2><p className="lead">Поможем как с новой системой, так и с компьютером, который уже есть.</p></div><div className="service-list">{services.map((item, index) => <article key={item.title}><b>{String(index + 1).padStart(2, '0')}</b><div><h3>{item.title}</h3><p>{item.text}</p></div><ChevronRight /></article>)}</div></section>;
}

function Builds({ onRequest }) {
  return <section id="builds" className="section block"><p className="eyebrow">ПРИМЕРЫ СБОРОК</p><h2>Точка старта для твоей конфигурации</h2><p className="lead">Цены ориентировочные и нужны для учебной демонстрации.</p><div className="cards builds">{builds.map(({ icon: Icon, ...build }) => <article className={`build-card ${build.tone} ${build.featured ? 'featured' : ''}`} key={build.title}><div className="build-media"><img src={build.image} alt={build.alt} width="860" height="860" loading="lazy" /></div><div className="build-content"><div className="build-top"><Icon /><span>{build.badge}</span></div><h3>{build.title}</h3><strong>{build.price}</strong><ul>{build.specs.map(spec => <li key={spec}><Check /> {spec}</li>)}</ul><button className="btn secondary" type="button" onClick={() => onRequest(`Сборка ${build.title}`)}>Обсудить сборку <ArrowRight /></button></div></article>)}</div></section>;
}

function getRecommendation({ budget, task, resolution, monitor, assembly }) {
  const amount = Number(budget) || 0;
  let title = 'Базовая сборка', range = 'до 50 000 ₽';
  if (amount > 160000) { title = 'Производительная сборка высокого уровня'; range = 'от 160 000 ₽'; }
  else if (amount > 100000) { title = 'Мощный игровой ПК'; range = '100 000–160 000 ₽'; }
  else if (amount >= 50000) { title = task === 'work' ? 'Средний рабочий ПК' : 'Средний игровой ПК'; range = '50 000–100 000 ₽'; }
  const tasks = { study: 'для учёбы и повседневных задач', games: 'для современных игр', work: 'для рабочих программ и многозадачности', creative: 'для монтажа и 3D' };
  const resolutions = { fhd: 'Full HD', qhd: '2K', uhd: '4K' };
  let note = `${title} ${tasks[task]} с расчётом на ${resolutions[resolution]}.`;
  if (resolution === 'uhd' && amount < 100000) note += ' Для комфортной работы в 4K стоит увеличить бюджет или снизить графические настройки.';
  if (monitor) note += ' Часть бюджета нужно заложить на монитор.';
  if (assembly) note += ' В расчёте учитываем сборку, тестирование и базовую настройку.';
  return { title, range, note };
}

function PcSelector({ onRequest }) {
  const [form, setForm] = useState({ budget: 85000, task: 'games', resolution: 'fhd', monitor: false, assembly: true });
  const [result, setResult] = useState(null);
  const update = e => setForm(v => ({ ...v, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const submit = e => { e.preventDefault(); setResult(getRecommendation(form)); };
  return <section id="selector" className="section selector block"><div className="selector-intro"><p className="eyebrow">ПОДБОР ПК</p><h2>Подберём класс компьютера за минуту</h2><p className="lead">Это простой демонстрационный расчёт — финальная конфигурация зависит от актуальных цен и комплектующих.</p><CircleGauge /></div>
    <form className="selector-form" onSubmit={submit}>
      <label>Бюджет, ₽<input type="number" name="budget" min="30000" step="5000" value={form.budget} onChange={update} required /></label>
      <label>Основная задача<select name="task" value={form.task} onChange={update}><option value="study">Учёба</option><option value="games">Игры</option><option value="work">Работа</option><option value="creative">Монтаж / 3D</option></select></label>
      <label>Разрешение монитора<select name="resolution" value={form.resolution} onChange={update}><option value="fhd">Full HD</option><option value="qhd">2K</option><option value="uhd">4K</option></select></label>
      <div className="checks"><label><input type="checkbox" name="monitor" checked={form.monitor} onChange={update} /> Нужен монитор</label><label><input type="checkbox" name="assembly" checked={form.assembly} onChange={update} /> Нужна сборка и настройка</label></div>
      <button className="btn primary" type="submit">Получить рекомендацию <ArrowRight /></button>
      {result && <div className="result" aria-live="polite"><small>РЕКОМЕНДАЦИЯ</small><h3>{result.title}</h3><strong>Ориентир: {result.range}</strong><p>{result.note}</p><button className="btn secondary" type="button" onClick={() => onRequest(`${result.title}, бюджет ${form.budget} ₽`)}>Обсудить эту конфигурацию</button></div>}
    </form>
  </section>;
}

function Process() {
  const steps = [['1', 'Расскажи о задачах', 'Заполни подбор или оставь учебную заявку.'], ['2', 'Получи предложение', 'Сравним варианты и объясним каждую деталь.'], ['3', 'Проверка системы', 'После сборки проведём тесты и покажем результаты.']];
  return <section id="process" className="section block"><p className="eyebrow">КАК РАБОТАЕМ</p><h2>Три понятных шага</h2><div className="steps">{steps.map(([number, title, text]) => <article key={number}><b>{number}</b><h3>{title}</h3><p>{text}</p></article>)}</div></section>;
}

function UpgradeDemo() {
  const before = ['8 ГБ оперативной памяти', 'HDD', 'Встроенная графика', 'Долгая загрузка системы'];
  const after = ['16 ГБ оперативной памяти', 'SSD', 'Дискретная видеокарта', 'Быстрая и стабильная работа'];
  return <section id="upgrade" className="section block upgrade" aria-labelledby="upgrade-title"><p className="eyebrow">АПГРЕЙД</p><h2 id="upgrade-title">До и после модернизации</h2><p className="lead">Демонстрационный пример возможного направления апгрейда.</p><div className="upgrade-grid"><article><small>ДО</small><h3>Базовая система</h3><ul>{before.map(item => <li key={item}>{item}</li>)}</ul></article><ArrowRight aria-hidden="true" /><article className="upgrade-after"><small>ПОСЛЕ</small><h3>Обновлённая система</h3><ul>{after.map(item => <li key={item}><Check /> {item}</li>)}</ul></article></div></section>;
}

const faqItems = [
  ['Сколько времени занимает сборка ПК?', 'Обычно подбор, сборка и полное тестирование занимают несколько рабочих дней. Срок зависит от наличия комплектующих.'],
  ['Можно ли собрать компьютер под конкретный бюджет?', 'Да. Начинаем с бюджета и задач, а затем распределяем стоимость между компонентами без ненужных переплат.'],
  ['Поможете ли вы подобрать комплектующие?', 'Да. Проверим совместимость, охлаждение, питание и возможность будущего апгрейда, а выбор объясним простыми словами.'],
  ['Можно ли модернизировать уже существующий ПК?', 'Да. Сначала определим слабые места и предложим только те замены, которые дадут заметный практический эффект.'],
  ['Что входит в настройку после сборки?', 'Проверка компонентов, обновление драйверов, базовая настройка системы и стресс-тесты температуры и стабильности.']
];

function Faq() {
  const [open, setOpen] = useState(null);
  return <section id="faq" className="section block faq" aria-labelledby="faq-title"><p className="eyebrow">FAQ</p><h2 id="faq-title">Частые вопросы</h2><div className="faq-list">{faqItems.map(([question, answer], index) => { const expanded = open === index; return <article key={question} className={expanded ? 'is-open' : ''}><button type="button" aria-expanded={expanded} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(expanded ? null : index)}><span>{question}</span><ChevronDown /></button><div id={`faq-answer-${index}`} className="faq-answer" aria-hidden={!expanded}><div><p>{answer}</p></div></div></article>; })}</div></section>;
}

function ContactSection({ onRequest }) {
  return <section id="contacts" className="section contact-section"><div><p className="eyebrow">КОНТАКТЫ</p><h2>Обсудим будущий компьютер?</h2><p>Контакты демонстрационные. Для просмотра сценария нажми кнопку и заполни учебную заявку.</p><div className="contact-links"><a href="tel:+79000000000"><Phone /> {contacts.phone}</a><a href={`mailto:${contacts.email}`}><Mail /> {contacts.email}</a></div></div><button className="btn primary" type="button" onClick={() => onRequest('Новая конфигурация ПК')}><Send /> Оставить заявку</button></section>;
}

function RequestModal({ open, subject, onClose }) {
  const [sent, setSent] = useState(false);
  useEffect(() => { if (open) { setSent(false); document.body.classList.add('modal-open'); } else document.body.classList.remove('modal-open'); return () => document.body.classList.remove('modal-open'); }, [open]);
  useEffect(() => { const close = e => e.key === 'Escape' && onClose(); window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, [onClose]);
  if (!open) return null;
  return <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" type="button" aria-label="Закрыть окно" onClick={onClose}><X /></button>{sent ? <div className="success"><CheckCircle2 /><h2 id="modal-title">Заявка сохранена</h2><p>Это учебная демонстрация: данные никуда не отправлялись.</p><button className="btn primary" type="button" onClick={onClose}>Понятно</button></div> : <><p className="eyebrow">УЧЕБНАЯ ЗАЯВКА</p><h2 id="modal-title">Обсудить конфигурацию</h2><p className="modal-subject">Тема: {subject}</p><form onSubmit={e => { e.preventDefault(); setSent(true); }}><label>Имя<input name="name" autoFocus required /></label><label>Телефон или Telegram<input name="contact" required /></label><label>Комментарий<textarea name="message" rows="4" defaultValue={subject} /></label><button className="btn primary" type="submit">Отправить заявку</button><small>Форма демонстрационная и не передаёт персональные данные.</small></form></>}</div></div>;
}

function Footer() {
  return <footer className="footer section"><a className="logo" href="#top"><img src="/assets/pandy-logo.webp" alt="Логотип PANDY PC" width="34" height="34" /> PANDY <span>PC</span></a><div><p>Учебный проект для портфолио. Компания и контактные данные вымышлены.</p><small>© 2026 PANDY PC</small></div></footer>;
}

export default function App() {
  const [modal, setModal] = useState({ open: false, subject: '' });
  const [chatOpen, setChatOpen] = useState(false);
  const openRequest = subject => { setChatOpen(false); setModal({ open: true, subject }); };
  return <><Header /><main><Hero onChatOpen={() => setChatOpen(true)} /><Advantages /><Services /><Builds onRequest={openRequest} /><PcSelector onRequest={openRequest} /><Process /><UpgradeDemo /><Faq /><ContactSection onRequest={openRequest} /></main><Footer /><button className={`mobile-request ${modal.open || chatOpen ? 'is-hidden' : ''}`} type="button" onClick={() => openRequest('Новая конфигурация ПК')}><Send /> Оставить заявку</button><ChatWidget open={chatOpen} onOpenChange={setChatOpen} onRequest={openRequest} /><RequestModal open={modal.open} subject={modal.subject} onClose={() => setModal({ open: false, subject: '' })} /></>;
}
