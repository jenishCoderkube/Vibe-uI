export function getComponentCategory(
  name: string,
): 'components' | 'animations' | 'backgrounds' | 'blocks' {
  const backgrounds = [
    'light-tunnel',
    'web-threads',
    'sliced-waves',
    'scanner',
    'lightfall',
    'dot-pattern',
    'grid-pattern',
    'particles',
    'meteors',
  ]
  const blocks = [
    'dashboard-01',
    'dashboard-02',
    'ecommerce-01',
    'ecommerce-02',
    'chat-01',
    'auth-01',
    'crypto-glass-01',
    'pricing-01',
    'kanban-01',
  ]
  const animations = [
    'animated-beam',
    'animated-gradient-text',
    'animated-list',
    'animated-shiny-text',
    'aurora-text',
    'blur-fade',
    'border-beam',
    'comic-text',
    'dia-text-reveal',
    'dock',
    'hyper-text',
    'kinetic-text',
    'line-shadow-text',
    'magic-card',
    'marquee',
    'message-scroller',
    'morphing-text',
    'number-ticker',
    'orbiting-circles',
    'scroll-based-velocity',
    'shimmer-button',
    'shine-border',
    'sparkles-text',
    'spinning-text',
    'terminal',
    'text-3d-flip',
    'text-animate',
    'text-glitch',
    'text-reveal',
    'typing-animation',
    'video-text',
    'word-rotate',
  ]
  if (backgrounds.includes(name)) return 'backgrounds'
  if (blocks.includes(name)) return 'blocks'
  if (animations.includes(name)) return 'animations'
  return 'components'
}
