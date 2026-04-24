import { isFunction } from './index'
import isBrowser from './isBrowser'

export function getTargetElement(target, defaultElement) {
  if (!isBrowser) {
    return undefined
  }

  if (!target) {
    return defaultElement
  }

  let targetElement

  if (isFunction(target)) {
    targetElement = target()
  } else if (target && typeof target === "object" && "current" in target) {
    targetElement = target.current
  } else {
    targetElement = target
  }

  return targetElement
}