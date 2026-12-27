// The kit's and the desktop app's text cuts (lib/clip.cjs, electron/clip.cjs): the same rule as shared/text/clip.ts.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { clip, clipDots, clipEnd } from '../lib/clip.cjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

test('clip, clipEnd and clipDots never leave half an emoji', () => {
  assert.equal(clip('ab\u{1F600}c', 3), 'ab')
  assert.equal(clip('ab\u{1F600}c', 4), 'ab\u{1F600}')
  assert.equal(clip('short', 10), 'short')
  assert.equal(clipEnd(`x🚀${'y'.repeat(8)}`, 9), 'y'.repeat(8))
  assert.equal(clipEnd('done 🚀', 50), 'done 🚀')
  assert.equal(clipDots('hello', 5), 'hello')
  assert.equal(clipDots('hello world', 6), 'hello…')
  assert.equal(clipDots('abcd🚀efg', 6), 'abcd…')
})

test('the desktop app carries the same file', () => {
  assert.equal(fs.readFileSync(path.join(ROOT, 'electron', 'clip.cjs'), 'utf8'), fs.readFileSync(path.join(ROOT, 'kit', 'lib', 'clip.cjs'), 'utf8'))
})
