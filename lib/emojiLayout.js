/**
 * Canvasに依存しない絵文字レイアウトの計算処理。
 * @param {string[]} lines
 * @param {number} size
 * @param {(text: string, fontSize: number) => {width: number, height: number}} measure
 */
function fitNormalFontSize(lines, size, measure) {
  const padding = size * 0.03
  const available = size - padding * 2
  let fontSize = size * 1.2

  while (fontSize > 8) {
    const metrics = lines.map((line) => measure(line, fontSize))
    const widest = Math.max(...metrics.map((metric) => metric.width))
    const lineHeight = Math.max(...metrics.map((metric) => metric.height)) * 1.05
    if (widest <= available && lineHeight * lines.length <= available) break
    fontSize -= 1
  }
  return fontSize
}

function fitTwoCharacterFontSize(chars, size, measure) {
  const padding = size * 0.03
  const gap = size * 0.06
  const cellWidth = (size - padding * 2 - gap) / 2
  const availableHeight = size - padding * 2
  let fontSize = size * 1.2

  while (fontSize > 8) {
    const metrics = chars.map((char) => measure(char, fontSize))
    if (metrics.every((metric) => metric.width <= cellWidth && metric.height <= availableHeight)) break
    fontSize -= 1
  }
  return fontSize
}

function getTwoCharacterCenters(size) {
  const padding = size * 0.03
  const gap = size * 0.06
  const cellWidth = (size - padding * 2 - gap) / 2
  return [padding + cellWidth / 2, padding + cellWidth + gap + cellWidth / 2]
}

function getDownloadFilename(text) {
  return `${text.replace(/\n/g, '_').replace(/[/:*?"<>|]/g, '_')}.png`
}

module.exports = {
  fitNormalFontSize,
  fitTwoCharacterFontSize,
  getTwoCharacterCenters,
  getDownloadFilename,
}
