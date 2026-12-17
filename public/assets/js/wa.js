// Ponto único do contato WhatsApp. O futuro chatbot (Fase 2) deve reutilizar este módulo.
export const WHATSAPP_NUMBER = '5512991755545';
export const MAX_MESSAGE_LENGTH = 600; // limite seguro de wa.me em iOS/Android (docs/spec.md §5)

export function validateLead({ name, goal, format, consent }) {
  if (!name || !name.trim()) return 'Informe como prefere ser chamado(a).';
  if (!goal) return 'Escolha seu principal objetivo.';
  if (!format) return 'Escolha o formato de atendimento.';
  if (!consent) return 'É preciso autorizar o contato para agendamento (LGPD).';
  return '';
}

export function buildWaMessage({ name, goal, format, shift }) {
  const lines = [
    `Olá! Me chamo ${(name || '').trim() || '[seu nome]'}. Vim pelo site do Dr. Rhay Bertholdo e gostaria de agendar uma avaliação.`,
    `• Objetivo: ${goal || '[escolha um objetivo]'}`,
    `• Formato: ${format || '[escolha o formato]'}`,
  ];
  if (shift) lines.push(`• Turno de preferência: ${shift}`);
  return lines.join('\n').slice(0, MAX_MESSAGE_LENGTH);
}

export const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
