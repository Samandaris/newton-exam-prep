import type { Subject } from '../domain/types'
import { ChemistryLeftBackdrop, ChemistryRightBackdrop } from './quiz-backdrops/ChemistryBackdrop'
import { EnglishLeftBackdrop, EnglishRightBackdrop } from './quiz-backdrops/EnglishBackdrop'
import { GeodesyLeftBackdrop, GeodesyRightBackdrop } from './quiz-backdrops/GeodesyBackdrop'
import { MathLeftBackdrop, MathRightBackdrop } from './quiz-backdrops/MathBackdrop'

export type BackdropSubject = Subject | 'english'

function LeftArtwork({ subject }: { subject: BackdropSubject }) {
  switch (subject) {
    case 'chemistry':
      return <ChemistryLeftBackdrop />
    case 'geodesy':
      return <GeodesyLeftBackdrop />
    case 'english':
      return <EnglishLeftBackdrop />
    case 'math':
    default:
      return <MathLeftBackdrop />
  }
}

function RightArtwork({ subject }: { subject: BackdropSubject }) {
  switch (subject) {
    case 'chemistry':
      return <ChemistryRightBackdrop />
    case 'geodesy':
      return <GeodesyRightBackdrop />
    case 'english':
      return <EnglishRightBackdrop />
    case 'math':
    default:
      return <MathRightBackdrop />
  }
}

export function QuizSubjectBackdrop({ subject }: { subject: BackdropSubject }) {
  return (
    <div className="quiz-backdrop" data-quiz-subject={subject} aria-hidden="true">
      <div key={subject} className="quiz-backdrop-stage">
        <div className="quiz-backdrop-glow" />
        <div className="quiz-backdrop-panel quiz-backdrop-panel--left">
          <LeftArtwork subject={subject} />
        </div>
        <div className="quiz-backdrop-panel quiz-backdrop-panel--right">
          <RightArtwork subject={subject} />
        </div>
      </div>
    </div>
  )
}
