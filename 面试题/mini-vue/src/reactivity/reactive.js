import { mutableHandles } from './baseHandlers.js'
export const reactiveMap = new WeakMapMap()
export function reactive(target) {
  return createReactiveObject(target, mutableHandles)
}

function createReactiveObject(target, mutableHandles) {   // 创建响应式对象
  if (typeof target !== 'object') {
    return target
  }
  const existingProxy = proxyMap.get(target)
  if (existingProxy) {
    return existingProxy
  }
  const proxy = new Proxy(target, mutableHandles)
  proxyMap.set(target, proxy)
  return proxy
}