import { Vector } from '../core/Vector.js'
import { wrap } from '../core/wrap.js'

export class Ship {
  static SHAPE = [new Vector(15, 0), new Vector(-10, -8), new Vector(-10, 8)]
  static FILL = '#83C9F4'

  #position
  #velocity
  #rotation
  #bounds

  get position() {
    return this.#position
  }

  get velocity() {
    return this.#velocity
  }

  get rotation() {
    return this.#rotation
  }

  constructor({ position, velocity, rotation, bounds }) {
    this.#position = position
    this.#velocity = velocity
    this.#rotation = rotation
    this.#bounds = bounds
  }

  update = (dt) => {
    this.#position.add(this.#velocity.scaledBy(dt))
    wrap(this.#position, this.#bounds)
  }

  render = (ctx) => {
    const [x, y] = this.#position.value
    const [first, ...shape] = Ship.SHAPE

    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(this.#rotation)
    ctx.fillStyle = Ship.FILL

    ctx.beginPath()

    ctx.moveTo(first.value[0], first.value[1])
    shape.forEach((p) => ctx.lineTo(p.value[0], p.value[1]))

    ctx.closePath()
    ctx.fill()

    ctx.restore()
  }
}
