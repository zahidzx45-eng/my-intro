import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EDUCATION_TIMELINE,
  LEARNING_GOALS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import {
  buildResumeSummaryText,
  filterSkillGroups,
  isPlaceholderLink,
  validateContactForm,
} from './portfolioValidation';

test('validateContactForm rejects empty and whitespace-only fields', () => {
  const result = validateContactForm({ name: '   ', email: '', message: '  ' });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('validateContactForm rejects malformed email and short message', () => {
  const result = validateContactForm({
    name: 'Aarav',
    email: 'not-an-email',
    message: 'Hi there',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.errors.name, undefined);
  assert.equal(result.errors.email, 'Please enter a valid email address.');
  assert.equal(result.errors.message, 'Message must be at least 10 characters.');
});

test('validateContactForm trims and accepts valid submission', () => {
  const result = validateContactForm({
    name: '  Priya Sharma  ',
    email: '  priya@example.com ',
    message: '  Let us collaborate on a Python database project.  ',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.deepEqual(result.sanitized, {
    name: 'Priya Sharma',
    email: 'priya@example.com',
    message: 'Let us collaborate on a Python database project.',
  });
});

test('filterSkillGroups returns all groups or narrows to selected category', () => {
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'all').length, 3);
  const webOnly = filterSkillGroups(SKILL_GROUPS, 'web');
  assert.equal(webOnly.length, 1);
  assert.equal(webOnly[0].id, 'web');
});

test('isPlaceholderLink detects # and empty links', () => {
  assert.equal(isPlaceholderLink('#'), true);
  assert.equal(isPlaceholderLink('  '), true);
  assert.equal(isPlaceholderLink('https://github.com/zahid'), false);
});

test('buildResumeSummaryText includes all key sections', () => {
  const summary = buildResumeSummaryText({
    name: PROFILE.name,
    headline: PROFILE.headline,
    email: PROFILE.email,
    bio: PROFILE.bio,
    learningGoals: LEARNING_GOALS,
    skillGroups: SKILL_GROUPS,
    projects: PROJECTS,
    education: EDUCATION_TIMELINE,
  });

  assert.match(summary, /MOHAMMED ZAHID/);
  assert.match(summary, /zahidzx45@gmail\.com/);
  assert.match(summary, /IPL Ticket Booking System/);
  assert.match(summary, /Student Management System/);
  assert.match(summary, /Bachelor of Technology \(B\.Tech\)/);
});
