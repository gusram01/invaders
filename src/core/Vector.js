export class Vector {
  #vector

  get value() {
    return this.#vector
  }

  /**
   * Creates a new Vector instance with the given components.
   * @param  {...number} args
   */
  constructor(...args) {
    if (args.length < 1) {
      throw new Error('Vector must have at least one component')
    }

    this.#vector = args
  }

  /**
   * Adds another vector to this vector. Both vectors must have the same number of components.
   * @param {Vector} vector
   */
  add(vector) {
    if (vector.value.length !== this.value.length) {
      throw new Error(
        'Vectors must have the same number of components to be added',
      )
    }

    for (let i = 0; i < vector.value.length; i++) {
      this.#vector[i] += vector.value[i]
    }
  }

  /**
   * Subtracts another vector from this vector. Both vectors must have the same number of components.
   * @param {Vector} vector
   */
  sub(vector) {
    if (vector.value.length !== this.value.length) {
      throw new Error(
        'Vectors must have the same number of components to be subtracted',
      )
    }

    for (let i = 0; i < vector.value.length; i++) {
      this.#vector[i] -= vector.value[i]
    }
  }

  /**
   * Returns a new vector that is the result of scaling this vector by a scalar value.
   *
   * @param {number} scalar - The value to scale the vector by.
   * @returns {Vector} A new vector with the scaled components.
   */
  scaledBy(scalar) {
    const scaledValue = scalar
    const newVector = this.value.map((component) => component * scaledValue)

    return new Vector(...newVector)
  }

  set(...args) {
    if (args.length !== this.value.length) {
      throw new Error('New vector must have the same number of components')
    }

    this.#vector = args
  }
}
