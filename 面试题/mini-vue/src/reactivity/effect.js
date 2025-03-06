const targetMap = new WeakMap()

export function track(target, type, key) {
  let depsMap = target
  targetMap.set(target)
}

export function trigger(target, type, key) {

}

