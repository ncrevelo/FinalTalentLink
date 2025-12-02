import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  capitalize,
  debounce,
  formatDate,
  formatDateTime,
  generateId,
  getInitials,
  isValidEmail,
  isValidPassword,
  isValidPhone,
  objectToQueryString,
  truncateText
} from './index';

afterEach(() => {
  vi.clearAllMocks();
  vi.useRealTimers();
});

describe('shared utils', () => {
  it('validates email format', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
    expect(isValidEmail('invalid-email')).toBe(false);
  });

  it('validates password length', () => {
    expect(isValidPassword('123456')).toBe(true);
    expect(isValidPassword('123')).toBe(false);
  });

  it('validates phone numbers', () => {
    expect(isValidPhone('+34 600 123 456')).toBe(true);
    expect(isValidPhone('1234')).toBe(false);
  });

  it('formats date in spanish locale', () => {
    const formatted = formatDate('2025-11-22');
    expect(formatted).toContain('2025');
    expect(formatted.toLowerCase()).toContain('noviembre');

    const fromDateObj = formatDate(new Date('2025-11-22T00:00:00Z'));
    expect(fromDateObj).toContain('2025');
    expect(fromDateObj.toLowerCase()).toContain('noviembre');
  });

  it('formats date time in spanish locale', () => {
    const formatted = formatDateTime(new Date('2025-11-22T15:30:00Z'));
    expect(formatted).toContain('2025');
    expect(formatted).toMatch(/:\d{2}/);

    const fromString = formatDateTime('2025-11-22T15:30:00Z');
    expect(fromString).toContain('2025');
  });

  it('capitalizes first letter', () => {
    expect(capitalize('talentLINK')).toBe('Talentlink');
  });

  it('truncates long text', () => {
    expect(truncateText('hola mundo', 20)).toBe('hola mundo');
    expect(truncateText('una descripción muy larga', 10)).toBe('una descri...');
  });

  it('generates unique ids', () => {
    const first = generateId();
    const second = generateId();
    expect(first).not.toBe(second);
    expect(first.length).toBeGreaterThan(6);
  });

  it('debounces function calls', () => {
    vi.useFakeTimers();
    const spy = vi.fn();
    const debounced = debounce(spy, 300);

    debounced('first');
    debounced('second');

    expect(spy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(300);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith('second');
  });

  it('converts objects to query strings', () => {
    const query = objectToQueryString({ search: 'talent', page: 2, skip: undefined });
    expect(query).toContain('search=talent');
    expect(query).toContain('page=2');
    expect(query).not.toContain('skip');
  });

  it('extracts initials', () => {
    expect(getInitials('María José Lopez')).toBe('MJ');
    expect(getInitials('Ana')).toBe('A');
  });
});
