import { Vector } from '../core/Vector.js'

/**
 * Represents the state of a character in the game.
 */
export class Character {
  /** @type {Vector} */
  #position
  /** @type {Vector} */
  #velocity

  /**
   * Gets the character's position.
   * @returns {Vector}
   */
  get position() {
    return this.#position
  }

  /**
   * Gets the character's velocity.
   * @returns {Vector}
   */
  get velocity() {
    return this.#velocity
  }

  /**
   * Creates a new CharacterState.
   * @param {Object} params - The initialization parameters.
   * @param {Vector} params.position - The starting position vector.
   * @param {Vector} params.velocity - The starting velocity vector.
   */
  constructor({ position, velocity }) {
    if (!position || !velocity) {
      throw new Error('Missing required parameters for Rectangle')
    }

    this.#position = position
    this.#velocity = velocity
  }

  /**
   * Updates the character's position based on its velocity and the time delta.
   *
   * @param {number} dt - The time delta in milliseconds since the last update.
   */
  update = (dt) => {
    this.#position.add(this.#velocity.scaledBy(dt))
  }

  /**
   * Renders the character on the canvas using its current position.
   *
   * @param {CanvasRenderingContext2D} ctx
   */
  render = (ctx) => {
    const [x, y] = this.#position.value
    ctx.fillStyle = 'lightblue'
    ctx.fillRect(x, y, 150, 65)
  }
}
