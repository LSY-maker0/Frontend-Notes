import { useState, useEffect } from "react";

export function useWindowScroll() {
  const [y, setY] = useState(0)
  window.addEventListener('scroll', () => {
    // console.log(window.scrollY);
    setY(window.scrollY)
  })

  return [y]
}

export function useDebounce(fn, wait = 1000) {
  let timer = null
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => {
      fn.call(this, ...args)
    }, wait)
  }
}