import { CHAT_RULES, UNKNOWN_ACTIONS } from '../data/chatRules.js';
import { PC_LEVELS } from '../data/pcRecommendationRules.js';

export function normalizeMessage(value = '') {
  return value.toLocaleLowerCase('ru-RU').replace(/ё/g, 'е').replace(/[^a-zа-я0-9\s]/gi, ' ').replace(/\s+/g, ' ').trim();
}

export function getChatResponse(input) {
  const normalized = normalizeMessage(input);
  const rule = CHAT_RULES.find(item => item.keywords.some(keyword => normalized.includes(normalizeMessage(keyword))));
  return rule || {
    id: 'unknown',
    text: 'Я не смог точно определить вопрос. Попробуйте сформулировать его иначе или выберите одну из тем ниже.',
    actions: UNKNOWN_ACTIONS
  };
}

export function buildPcRecommendation(answers) {
  const level = PC_LEVELS[answers.budget] || PC_LEVELS['80 000–120 000 ₽'];
  const extras = answers.extras?.length && !answers.extras.includes('Ничего дополнительного') ? answers.extras.join(', ').toLocaleLowerCase('ru-RU') : 'не выбрано';
  const taskNotes = {
    'Игры': 'Главный приоритет — видеокарта и стабильное охлаждение для продолжительной нагрузки.',
    'Учёба и работа': 'Главный приоритет — быстрый SSD, тихая работа и надёжность без переплаты за лишнюю графическую мощность.',
    'Монтаж и 3D': 'Главный приоритет — многоядерный процессор, запас оперативной памяти и производительная видеокарта.',
    'Универсальный вариант': 'Конфигурация сбалансирована между повседневной работой, играми и возможностью будущего апгрейда.'
  };
  const resolutionWarning = answers.resolution === '4K' && answers.budget !== 'Более 160 000 ₽'
    ? '\nДля 4K может потребоваться более высокий бюджет или снижение настроек в тяжёлых задачах.' : '';
  const summary = `Подбор Pandy: ${level.name}\nЗадача: ${answers.task}\nБюджет: ${answers.budget}\nРазрешение: ${answers.resolution}\nДополнительно: ${extras}\n\nРекомендация:\n${level.parts.map(item => `• ${item}`).join('\n')}\n\n${taskNotes[answers.task]}${resolutionWarning}\n\nЭто ориентировочная рекомендация для демонстрационного проекта.`;
  return {
    level: level.name,
    formText: summary,
    message: `По вашим ответам подойдёт конфигурация уровня ${level.name}.\n\nОсновная задача: ${answers.task}\nБюджет: ${answers.budget}\nРазрешение: ${answers.resolution}\nДополнительно: ${extras}\n\nРекомендация:\n${level.parts.map(item => `• ${item}`).join('\n')}\n\n${taskNotes[answers.task]}${resolutionWarning}\n\nЭто ориентировочная рекомендация для демонстрационного проекта.`
  };
}
