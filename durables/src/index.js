import { DurableObject } from 'cloudflare:workers'

export class TestDO extends DurableObject {
  fetch() {
    return new Response("Hello, from DO!")
  }

  async greet() {
    return 'hello'
  }
}

export default {
  fetch() {
    // Doesn't have to do anything, but a DO cannot be the default export
    return new Response("Hello, world!");
  },
};
