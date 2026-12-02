import type { SkillCategoryId, SkillGroup } from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
  sanitized: ContactFormInput;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const sanitized: ContactFormInput = {
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
  };

  const errors: ContactFormErrors = {};

  if (!sanitized.name) {
    errors.name = 'Please enter your name.';
  } else if (sanitized.name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(sanitized.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!sanitized.message) {
    errors.message = 'Please enter a short message about your project or inquiry.';
  } else if (sanitized.message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function filterSkillGroups(
  groups: SkillGroup[],
  activeCategory: SkillCategoryId | 'all'
): SkillGroup[] {
  if (activeCategory === 'all') {
    return groups;
  }
  return groups.filter((group) => group.id === activeCategory);
}

export function isPlaceholderLink(url: string): boolean {
  const trimmed = url.trim();
  return trimmed === '' || trimmed === '#';
}

export function buildResumeSummaryText(params: {
  name: string;
  headline: string;
  email: string;
  bio: string;
  learningGoals: string[];
  skillGroups: SkillGroup[];
  projects: Array<{ title: string; description: string; techStack: string[] }>;
  education: Array<{ degree: string; status: string }>;
}): string {
  const lines: string[] = [
    params.name.toUpperCase(),
    params.headline,
    `Email: ${params.email}`,
    '',
    'PROFILE',
    params.bio,
    '',
    'EDUCATION',
    ...params.education.map((edu) => `- ${edu.degree} | ${edu.status}`),
    '',
    'TECHNICAL SKILLS',
    ...params.skillGroups.map(
      (group) =>
        `- ${group.title}: ${group.items.map((item) => `${item.name} (${item.proficiency})`).join(', ')}`
    ),
    '',
    'PROJECTS',
    ...params.projects.map(
      (proj) => `- ${proj.title}: ${proj.description} [${proj.techStack.join(', ')}]`
    ),
    '',
    'LEARNING OBJECTIVES',
    ...params.learningGoals.map((goal) => `- ${goal}`),
  ];

  return lines.join('\n');
}
