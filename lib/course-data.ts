import { section1 } from './sections/section1-es6';
import { section2 } from './sections/section2-typescript';
import { section3 } from './sections/section3-react-basic';
import { section4 } from './sections/section4-react-advanced';
import { section5 } from './sections/section5-ecosystem';
import { Section } from './types';

export const COURSE_DATA: Section[] = [section1, section2, section3, section4, section5];
export type { Section, ContentBlock, Lesson } from './types';
