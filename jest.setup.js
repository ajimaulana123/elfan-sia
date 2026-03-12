import '@testing-library/jest-dom'

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      pathname: '/',
      query: {},
      asPath: '/',
    }
  },
  useSearchParams() {
    return new URLSearchParams()
  },
  usePathname() {
    return '/'
  },
  redirect: jest.fn(),
}))

// Mock session
jest.mock('./lib/session', () => ({
  verifySession: jest.fn(() => Promise.resolve({
    userId: 'test-user-id',
    email: 'test@example.com',
    role: 'GURU',
    isWaliKelas: true,
  })),
  createSession: jest.fn(),
  deleteSession: jest.fn(),
}))

// Mock fetch globally
global.fetch = jest.fn()

// Reset mocks after each test
afterEach(() => {
  jest.clearAllMocks()
})
