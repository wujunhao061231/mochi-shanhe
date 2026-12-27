import {river} from './levee.js'
import {porcelain} from './kiln.js'
// Each journey owns its survey, stations and race-specific design.
// Keep route ids stable for stored ghosts, bookmarks and practice links.
export const journeys=[porcelain,river]
export const addition=id=>journeys[id-10]
export const coloursOf=field=>journeys.map(j=>j.art[field])
