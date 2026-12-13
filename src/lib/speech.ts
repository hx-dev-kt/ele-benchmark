import type { Question } from '../data/types'

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function questionToSpeech(question: Question): string {
  const parts = [question.prompt, ...(question.answers ? [`Choose ${question.answers.length} answers`] : []), ...question.options.map((option, i) => `${String.fromCharCode(65 + i)}. ${option}`)]
  return parts.join('. ').replace(/___/g, 'blank').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ')
}

export function speak(text: string): void {
  if (!canSpeak()) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = 0.9
  window.speechSynthesis.speak(utterance)
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel()
}
