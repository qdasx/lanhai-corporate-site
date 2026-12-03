export * from './hero'
export * from './solution'
export * from './caseStudy'
export * from './insight'
export * from './siteSettings'
export * from './navigation'

import { type SchemaTypeDefinition } from 'sanity'
import { hero } from './hero'
import { solution } from './solution'
import { caseStudy } from './caseStudy'
import { insight } from './insight'
import { siteSettings } from './siteSettings'
import { navigation, navItem } from './navigation'

export const schemaTypes: SchemaTypeDefinition[] = [
  hero,
  solution,
  caseStudy,
  insight,
  siteSettings,
  navigation,
  navItem,
]