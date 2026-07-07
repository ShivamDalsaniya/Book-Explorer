import '@testing-library/jest-dom'
import { TextDecoder, TextEncoder } from 'util'

global.TextEncoder = TextEncoder
global.TextDecoder = TextDecoder
global.__BOOK_EXPLORER_ENV__ = {}

beforeEach(() => {
  window.localStorage.clear()
  global.__BOOK_EXPLORER_ENV__ = {}
})
