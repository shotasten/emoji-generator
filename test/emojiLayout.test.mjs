import test from 'node:test'
import assert from 'node:assert/strict'
import {
  fitNormalFontSize,
  fitTwoCharacterFontSize,
  getDownloadFilename,
  getTwoCharacterCenters,
} from '../lib/emojiLayout.js'

const measure = (width, height = 80) => (text, fontSize) => ({
  width: text.length * width * (fontSize / 80),
  height: height * (fontSize / 80),
})

test('複数行の通常レイアウトはキャンバス内に収まる最大サイズを選ぶ', () => {
  const size = 180
  const fontSize = fitNormalFontSize(['こんにちは', '世界'], size, measure(20, 80))
  assert.equal(fontSize, 80)
})

test('2文字レイアウトは各文字を左右のセルに収める', () => {
  const size = 180
  const fontSize = fitTwoCharacterFontSize(['A', 'B'], size, measure(100, 80))
  const cellWidth = (size - size * 0.06 - size * 0.06) / 2
  assert.ok(fontSize <= cellWidth / 100 * 80)
  assert.ok(fontSize > 8)
  const [left, right] = getTwoCharacterCenters(size)
  assert.ok(left < size / 2 && right > size / 2)
})

test('ダウンロード名は改行とファイル名に使えない文字を置換する', () => {
  assert.equal(getDownloadFilename('A\nB:C?.png'), 'A_B_C_.png.png')
})
