import roadmapMarkdown from '../../ROADMAP.md?raw'
import { parseRoadmap, stageLessons } from './parse.ts'

export type { Lesson, Priority, Stage } from './parse.ts'
export { stageLessons }

export const stages = parseRoadmap(roadmapMarkdown)
export const lessons = stages.flatMap(stageLessons)
