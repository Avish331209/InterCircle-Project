/**
 * Centralized Portfolio Content Entry Point
 *
 * Easy Content Management Guide:
 * - Update bio, photo, resume PDF path, education & social links in: ./profile.ts
 * - Update technical skills & categories in: ./skills.ts
 * - Add/edit internships in: ./experience.ts
 * - Add/remove projects & Live Demo URLs in: ./projects.ts
 * - Add/edit certifications & certificate images in: ./certifications.ts
 * - Add/edit awards & leadership roles in: ./achievements.ts
 */

export * from './types';
export {navItems, profile} from './profile';
export {skillCategories} from './skills';
export {experiences} from './experience';
export {projects, projectCategories} from './projects';
export {certifications} from './certifications';
export {achievements} from './achievements';
