import { getDisplayTopic, getStoredTopic } from './topics'
import { groupQuestionsByFamily } from './questions'
import type { Attempt, AttemptSummary, Question, Subject } from './types'

const EXAM_QUESTION_COUNT = 30
const TOPIC_QUESTION_COUNT = 10
const EXAM_DURATION_MS = 45 * 60 * 1_000

interface AttemptOptions {
  subject?: Subject
  now?: number
  random?: () => number
  idFactory?: () => string
  limit?: number
}

function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `attempt-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const sample = Math.min(0.999999999, Math.max(0, random()))
    const swapIndex = Math.floor(sample * (index + 1))
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
}

function randomItem<T>(items: T[], random: () => number): T {
  if (items.length === 0) throw new Error('Недостаточно заданий для теста')
  const sample = Math.min(0.999999999, Math.max(0, random()))
  return items[Math.floor(sample * items.length)]
}

function buildAttempt(
  selected: Question[],
  mode: Attempt['mode'],
  title: string,
  topic: string | null,
  options: AttemptOptions,
): Attempt {
  const now = options.now ?? Date.now()
  const random = options.random ?? Math.random
  const questionIds = selected.map((question) => question.id)
  const optionOrders = Object.fromEntries(selected.map((question) => [
    question.id,
    shuffle(question.options.map((_, index) => index), random),
  ]))

  return {
    id: options.idFactory?.() ?? createId(),
    subject: options.subject ?? 'math',
    mode,
    title,
    topic,
    questionIds,
    optionOrders,
    answers: Object.fromEntries(questionIds.map((id) => [id, null])),
    currentIndex: 0,
    startedAt: now,
    endsAt: mode === 'exam' ? now + EXAM_DURATION_MS : null,
    finishedAt: null,
    hintsUsed: [],
    status: 'active',
  }
}

function selectExamQuestions(questions: Question[], options: AttemptOptions = {}): Question[] {
  const count = options.limit ?? EXAM_QUESTION_COUNT
  const families = groupQuestionsByFamily(questions)
  if (families.size < count) throw new Error(`Для пробного экзамена нужно не менее ${count} семейств`)

  const random = options.random ?? Math.random
  return shuffle([...families.values()], random)
    .slice(0, count)
    .map((family) => randomItem(family, random))
}

export function createExamAttempt(questions: Question[], options: AttemptOptions = {}): Attempt {
  const selected = selectExamQuestions(questions, options)
  return buildAttempt(selected, 'exam', 'Пробный экзамен', null, options)
}

export function createTrainerAttempt(questions: Question[], options: AttemptOptions = {}): Attempt {
  const selected = selectExamQuestions(questions, options)
  return buildAttempt(selected, 'trainer', 'Тренажёр', null, options)
}

export function createTopicAttempt(questions: Question[], topic: string, options: AttemptOptions = {}): Attempt {
  const requestedCount = options.limit ?? TOPIC_QUESTION_COUNT
  const storedTopic = getStoredTopic(topic, options.subject ?? 'math')
  const matching = questions.filter((question) => question.topic === storedTopic)
  const families = groupQuestionsByFamily(matching)
  // Topic quizzes use up to ten distinct source questions. Duplicate families
  // are filtered for exams, where the user asked not to see semantic repeats.
  // A small topic may therefore repeat a family, but never a question ID.
  const count = options.subject === 'geodesy' ? Math.min(requestedCount, matching.length) : requestedCount
  if (count < 1 || matching.length < count) throw new Error(`В теме «${getDisplayTopic(storedTopic)}» меньше ${count} заданий`)

  const random = options.random ?? Math.random
  const selected = shuffle([...families.values()], random)
    .slice(0, count)
    .map((family) => randomItem(family, random))
  const selectedIds = new Set(selected.map((question) => question.id))

  if (selected.length < count) {
    const remaining = shuffle(matching.filter((question) => !selectedIds.has(question.id)), random)
    selected.push(...remaining.slice(0, count - selected.length))
  }

  return buildAttempt(selected, 'topic', getDisplayTopic(storedTopic), storedTopic, options)
}

export function createRetryAttempt(previous: Attempt, questions: Question[], options: AttemptOptions = {}): Attempt | null {
  const byId = new Map(questions.map((question) => [question.id, question]))
  const missed = previous.questionIds
    .filter((id) => previous.answers[id] == null || previous.answers[id] !== byId.get(id)?.correct_index)
    .map((id) => byId.get(id))
    .filter((question): question is Question => question !== undefined)

  if (missed.length === 0) return null
  const title = previous.topic ? `Повтор ошибок · ${getDisplayTopic(previous.topic)}` : 'Повтор ошибок'
  return buildAttempt(missed, 'retry', title, previous.topic, { ...options, subject: previous.subject })
}

export function gradeAttempt(attempt: Attempt, questionsById: Map<string, Question>): AttemptSummary {
  let correct = 0
  let skipped = 0
  const missedQuestionIds: string[] = []

  for (const id of attempt.questionIds) {
    const question = questionsById.get(id)
    const answer = attempt.answers[id]
    if (answer == null) {
      skipped += 1
      missedQuestionIds.push(id)
    } else if (question && answer === question.correct_index) {
      correct += 1
    } else {
      missedQuestionIds.push(id)
    }
  }

  const total = attempt.questionIds.length
  const incorrect = total - correct - skipped
  const finishedAt = attempt.finishedAt ?? Date.now()

  return {
    attemptId: attempt.id,
    total,
    correct,
    incorrect,
    skipped,
    score: total ? Math.round((correct / total) * 1_000) / 10 : 0,
    elapsedMs: Math.max(0, finishedAt - attempt.startedAt),
    hintCount: new Set(attempt.hintsUsed).size,
    missedQuestionIds,
  }
}

export function isAttemptExpired(attempt: Attempt, now = Date.now()): boolean {
  return attempt.endsAt !== null && now >= attempt.endsAt
}

export function setAnswer(attempt: Attempt, questionId: string, originalOptionIndex: number): Attempt {
  if (!attempt.questionIds.includes(questionId)) throw new Error('Задание не входит в эту попытку')
  const optionCount = attempt.optionOrders[questionId]?.length ?? 0
  if (!Number.isInteger(originalOptionIndex) || originalOptionIndex < 0 || originalOptionIndex >= optionCount) {
    throw new RangeError(`Индекс ответа должен быть от 0 до ${optionCount - 1}`)
  }
  return { ...attempt, answers: { ...attempt.answers, [questionId]: originalOptionIndex } }
}

export function setCurrentQuestion(attempt: Attempt, index: number): Attempt {
  if (!Number.isInteger(index) || index < 0 || index >= attempt.questionIds.length) return attempt
  return { ...attempt, currentIndex: index }
}

export function recordHintUse(attempt: Attempt, questionId: string): Attempt {
  if (!attempt.questionIds.includes(questionId) || attempt.hintsUsed.includes(questionId)) return attempt
  return { ...attempt, hintsUsed: [...attempt.hintsUsed, questionId] }
}
