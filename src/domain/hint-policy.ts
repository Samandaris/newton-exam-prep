import { getFamilyId } from './questions'
import type { Question } from './types'

export interface HintPresentation {
  hint: string
  formula?: string
}

const safeFamilyHints: Record<string, string> = {
  'MATH-016': 'Проверьте, существует ли очевидный вектор, который удовлетворяет равенству системы.',
  'MATH-034': 'Учтите положение точки на комплексной плоскости и заданный диапазон значений.',
  'MATH-042': 'Сравните определения двух видов несобственных интегралов и обратите внимание на границы.',
  'MATH-049': 'Вспомните название угла между положительной действительной полуосью и радиус-вектором.',
  'MATH-059': 'Представьте подынтегральное выражение через стандартную тригонометрическую функцию и найдите первообразную.',
  'MATH-060': 'После подстановки выразите дифференциал через новую переменную и упростите корень в знаменателе.',
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/\\(?:operatorname|mathrm|text)\s*\{([^{}]*)\}/g, ' $1 ')
    .replace(/\\pi\b/g, ' pi ')
    .replace(/\\(?:tan|cot|sin|cos|sec|csc)\b/g, ' $& ')
    .replace(/\\[a-z]+/g, ' ')
    .replace(/[{}$\\_^()[\],.;:+*=<>/|]/g, ' ')
    .replace(/π/g, ' pi ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ')
}

function answerAppearsIn(question: Question, candidate: string): boolean {
  const answer = normalize(question.options[question.correct_index] ?? '')
  const hint = normalize(candidate)
  if (!answer || !hint) return false
  if (` ${hint} `.includes(` ${answer} `)) return true

  if (/(нулев|zero)/i.test(question.options[question.correct_index] ?? '') && /(?:=\s*0|\b0\b|нулев)/i.test(candidate)) return true

  const words = answer.split(' ').filter((word) => word.length >= 5 || ['tan', 'cot', 'sin', 'cos', 'sec', 'csc', 'pi'].includes(word))
  return words.some((word) => {
    if (word.length < 5) return hint.split(' ').includes(word)
    const stem = word.slice(0, Math.min(6, word.length))
    return hint.split(' ').some((hintWord) => hintWord === word || hintWord.startsWith(stem))
  })
}

export function getHintPresentation(question: Question, includeFormula = question.type !== 'theoretical'): HintPresentation {
  const familyId = getFamilyId(question)
  const predefinedSafeHint = safeFamilyHints[familyId]
  if (predefinedSafeHint) return { hint: predefinedSafeHint }

  const hintLeaks = answerAppearsIn(question, question.hint)
  const formula = includeFormula && !answerAppearsIn(question, question.formula) ? question.formula : undefined

  return {
    hint: hintLeaks
      ? 'Определите подходящее правило и примените его к условию, не переходя сразу к вычислению ответа.'
      : question.hint,
    formula,
  }
}
