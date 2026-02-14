import type { PresentationConfig } from '../jay'

import SlideTitle from './slides/SlideTitle'
import SlideContext from './slides/SlideContext'
import SlideProfile from './slides/SlideProfile'
import SlideProducts from './slides/SlideProducts'
import SlideArgument from './slides/SlideArgument'
import SlideCaseFor1 from './slides/SlideCaseFor1'
import SlideCaseFor2 from './slides/SlideCaseFor2'
import SlideCaseAgainst1 from './slides/SlideCaseAgainst1'
import SlideCaseAgainst2 from './slides/SlideCaseAgainst2'
import SlideData from './slides/SlideData'
import SlidePhases from './slides/SlidePhases'
import SlideMetrics from './slides/SlideMetrics'
import SlideAlternatives from './slides/SlideAlternatives'
import SlideQuestions from './slides/SlideQuestions'
import SlideClosing from './slides/SlideClosing'

const raylo: PresentationConfig = {
  title: 'Raylo × Just Move In — Partnership Research',
  description: 'Should JMI partner with Raylo to offer tech leasing to UK home movers?',
  slides: [
    SlideTitle,
    SlideContext,
    SlideProfile,
    SlideProducts,
    SlideArgument,
    SlideCaseFor1,
    SlideCaseFor2,
    SlideCaseAgainst1,
    SlideCaseAgainst2,
    SlideData,
    SlidePhases,
    SlideMetrics,
    SlideAlternatives,
    SlideQuestions,
    SlideClosing,
  ],
}

export default raylo
