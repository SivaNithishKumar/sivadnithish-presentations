import type { PresentationConfig } from './jay'
import jay from './jay'
import raylo from './raylo'

const registry: Record<string, PresentationConfig> = {
  'jay-7f3a': jay,
  'raylo-x-jmi': raylo,
}

export default registry
