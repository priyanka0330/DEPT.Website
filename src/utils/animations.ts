import { animate, stagger } from 'animejs'

/**
 * DEPT-style animations using animejs v4
 */

// Menu open
export const animateMenuOpen = (menu: HTMLElement) => {
  animate(menu, {
    opacity: [0, 1],
    duration: 300,
    easing: 'ease-out'
  })
}

// Menu close
export const animateMenuClose = (
  menu: HTMLElement,
  onComplete: () => void
) => {
  animate(menu, {
    opacity: [1, 0],
    duration: 300,
    easing: 'ease-out',
    complete: onComplete
  })
}

// Grid stagger
export const animateGridItems = (
  selector: string,
  delayValue = 80
) => {
  animate(selector, {
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 600,
    delay: stagger(delayValue),
    easing: 'ease-out'
  })
}

// Fade in
export const fadeIn = (selector: string, duration = 500) => {
  animate(selector, {
    opacity: [0, 1],
    duration,
    easing: 'ease-out'
  })
}

// Slide up
export const slideUp = (
  selector: string,
  distance = 30,
  duration = 600
) => {
  animate(selector, {
    opacity: [0, 1],
    translateY: [distance, 0],
    duration,
    easing: 'ease-out'
  })
}

// Hover scale
export const hoverScale = (el: HTMLElement) => {
  const enter = () =>
    animate(el, {
      scale: 1.05,
      duration: 250,
      easing: 'ease-out'
    })

  const leave = () =>
    animate(el, {
      scale: 1,
      duration: 250,
      easing: 'ease-out'
    })

  el.addEventListener('mouseenter', enter)
  el.addEventListener('mouseleave', leave)

  return () => {
    el.removeEventListener('mouseenter', enter)
    el.removeEventListener('mouseleave', leave)
  }
}

// Scroll reveal
export const scrollReveal = (
  target: string | HTMLElement
) => {
  const elements: HTMLElement[] =
    typeof target === 'string'
      ? Array.from(document.querySelectorAll<HTMLElement>(target))
      : [target]

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        animate(entry.target as HTMLElement, {
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 600,
          easing: 'ease-out'
        })

        observer.unobserve(entry.target)
      })
    },
    { threshold: 0.15 }
  )

  elements.forEach((el) => observer.observe(el))
}