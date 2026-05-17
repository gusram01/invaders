import { GameLoop } from './core/GameLoop.js'
import { Vector } from './core/Vector.js'
import { Ship } from './entities/Ship.js'

/** @type {HTMLCanvasElement | null} */
const canvas = document.querySelector('#board-game')

if (!canvas) {
  throw new Error('Canvas element not found')
}

const ctx = canvas.getContext('2d')

if (!ctx) {
  throw new Error('Failed to get canvas context')
}

const originalWidth = canvas.clientWidth
const originalHeight = canvas.clientHeight

/**
 * @type {(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => void}
 * Adjusts the canvas size based on the device pixel ratio to ensure crisp rendering on high-DPI displays.
 *
 * @param {HTMLCanvasElement} canvas - The canvas element to adjust.
 * @param {CanvasRenderingContext2D} ctx - The 2D rendering context of the canvas.
 */
const adjustPixelRatio = (canvas, ctx) => {
  const dpr = window.devicePixelRatio

  canvas.width = Math.floor(originalWidth * dpr)
  canvas.height = Math.floor(originalHeight * dpr)

  ctx.scale(dpr, dpr)
}

adjustPixelRatio(canvas, ctx)

const ship = new Ship({
  position: new Vector(150, 150),
  velocity: new Vector(100, 0),
  rotation: 0,
  bounds: {
    width: originalWidth,
    height: originalHeight,
  },
})

new GameLoop(ship.update, () => {
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
  ship.render(ctx)
}).start()
