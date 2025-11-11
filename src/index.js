import { getPlatformProxy } from "wrangler"

const platform = await getPlatformProxy()

const id = platform.env.TEST.idFromName('test')
console.log(id.toString())

const stub = platform.env.TEST.get(id)
console.log(stub)

const res = await stub.fetch('http://any')
console.log(res)
console.log(await res.text())

const res2 = await stub.greet()
console.log(res2)
console.log(await res2.text())
