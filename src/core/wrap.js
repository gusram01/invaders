import { Vector } from './Vector.js'

/**
 * Wraps a position around the bounds of the canvas.
 * @param {Vector} position
 * @param {Object} bounds
 * @param {number} bounds.width - The width of the canvas.
 * @param {number} bounds.height - The height of the canvas.
 *
 */
export const wrap = (position, bounds) => {
  const [x, y] = position.value
  const { width, height } = bounds

  const wrappedX = ((x % width) + width) % width
  const wrappedY = ((y % height) + height) % height

  position.set(wrappedX, wrappedY)
}
