import { normaliseApiBase, resolveApiBase } from '../apiBase';

describe('normaliseApiBase', () => {
  it.each([
    ['http://localhost:3001', 'http://localhost:3001'],
    ['http://localhost:3001/', 'http://localhost:3001'],
    ['https://tunnel.example.dev///', 'https://tunnel.example.dev'],
    ['http://localhost:3001/api', 'http://localhost:3001'],
    ['http://localhost:3001/api/', 'http://localhost:3001'],
    ['http://localhost:3001/api/v1', 'http://localhost:3001'],
    ['/api', ''],
    ['/', ''],
    ['.', ''],
    ['  /api/  ', ''],
  ])('normalises %s to %s', (input, expected) => {
    expect(normaliseApiBase(input)).toBe(expected);
  });
});

describe('resolveApiBase', () => {
  it('uses the default when the value is missing or blank', () => {
    expect(resolveApiBase()).toBe('http://localhost:3001');
    expect(resolveApiBase('   ')).toBe('http://localhost:3001');
  });

  it('keeps an explicitly same-origin value', () => {
    expect(resolveApiBase('/api')).toBe('');
    expect(resolveApiBase('/')).toBe('');
  });

  it('keeps an origin-based value unchanged', () => {
    expect(resolveApiBase('https://tunnel.example.dev/')).toBe('https://tunnel.example.dev');
  });
});
