import type { ComponentType } from 'react'

import SlideTitle from './slides/SlideTitle'
import SlideAppStore from './slides/SlideAppStore'
import SlideTuio from './slides/SlideTuio'
import SlideAlignment from './slides/SlideAlignment'
import SlideStrategy from './slides/SlideStrategy'
import SlideFeasibility from './slides/SlideFeasibility'
import SlideRevenue from './slides/SlideRevenue'
import SlideRoadmap from './slides/SlideRoadmap'
import SlideCTA from './slides/SlideCTA'

export interface PresentationConfig {
  title: string
  description: string
  slides: ComponentType[]
}

const jay: PresentationConfig = {
  title: 'Jay — ChatGPT App Proposal',
  description: "Jay: Becoming the UK's First Home-Moving ChatGPT App",
  slides: [
    SlideTitle,
    SlideAppStore,
    SlideTuio,
    SlideAlignment,
    SlideStrategy,
    SlideFeasibility,
    SlideRevenue,
    SlideRoadmap,
    SlideCTA,
  ],
}

export default jay
