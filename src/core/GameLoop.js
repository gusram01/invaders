/**
 * A simple game loop implementation using requestAnimationFrame.
 *
 * The GameLoop class takes two functions as parameters: update and render.
 * The update function is called with the time delta (dt) in milliseconds since the last frame,
 * and is responsible for updating the game state.
 * The render function is responsible for rendering the game state to the screen.
 * The start method begins the game loop, and the loop continues until the stop method is called.
 *
 * @example
 *
 * import { GameLoop } from './core/GameLoop.js'
 *
 * const update = (dt) => {
 *   // Update game state based on dt
 * }
 *
 * const render = () => {
 *   // Render game state to the screen
 * }
 *
 * new GameLoop(update, render).start()
 *
 * Note: The stop, pause, resume, and step methods are not implemented yet and will throw an error if called.
 */
export class GameLoop {
  #update
  #render
  #lastTime = 0

  /**
   * Creates a new GameLoop instance.
   *
   * @param {function(number): void} update - The update function called each frame with the delta time in milliseconds.
   * @param {function(): void} render - The render function called to draw the current state.
   */
  constructor(update, render) {
    this.#update = update
    this.#render = render
  }

  /**
   * Starts the game loop.
   */
  start = () => {
    this.#lastTime = 0
    requestAnimationFrame(this.#tick)
  }

  /**
   * Stops the game loop. (Not implemented)
   * @throws {Error} Throws when called since it's not yet implemented.
   */
  stop() {
    throw new Error('Not implemented yet')
  }

  /**
   * Pauses the game loop. (Not implemented)
   * @throws {Error} Throws when called since it's not yet implemented.
   */
  pause() {
    throw new Error('Not implemented yet')
  }

  /**
   * Resumes the game loop. (Not implemented)
   * @throws {Error} Throws when called since it's not yet implemented.
   */
  resume() {
    throw new Error('Not implemented yet')
  }

  /**
   * Executes a single step of the game loop. (Not implemented)
   * @throws {Error} Throws when called since it's not yet implemented.
   */
  step() {
    throw new Error('Not implemented yet')
  }

  /**
   * The internal loop tick handler called by requestAnimationFrame.
   *
   * @param {number} timestamp - The current time provided by requestAnimationFrame.
   */
  #tick = (timestamp) => {
    if (!this.#lastTime) {
      this.#lastTime = timestamp
      requestAnimationFrame(this.#tick)
      return
    }

    const dt = (timestamp - this.#lastTime) / 1000 // Convert to seconds
    this.#lastTime = timestamp

    this.#update(dt)
    this.#render()

    requestAnimationFrame(this.#tick)
  }
}
