export interface RegistryCssVars {
  theme?: Record<string, string>
  light?: Record<string, string>
  dark?: Record<string, string>
}

export type RegistryCssRule = Record<string, Record<string, string> | string>

export interface ComponentCssMetadata {
  cssVars?: RegistryCssVars
  css?: Record<string, RegistryCssRule>
}

const FADE_ZOOM_CSS: ComponentCssMetadata = {
  cssVars: {
    theme: {
      'animate-fade-in': 'fade-in 0.15s ease-out',
      'animate-fade-out': 'fade-out 0.15s ease-in',
      'animate-zoom-in': 'zoom-in 0.15s ease-out',
      'animate-zoom-out': 'zoom-out 0.15s ease-in',
    },
  },
  css: {
    '@keyframes fade-in': {
      from: { opacity: '0' },
      to: { opacity: '1' },
    },
    '@keyframes fade-out': {
      from: { opacity: '1' },
      to: { opacity: '0' },
    },
    '@keyframes zoom-in': {
      from: { transform: 'scale(0.95)', opacity: '0' },
      to: { transform: 'scale(1)', opacity: '1' },
    },
    '@keyframes zoom-out': {
      from: { transform: 'scale(1)', opacity: '1' },
      to: { transform: 'scale(0.95)', opacity: '0' },
    },
  },
}

const SLIDE_OVERLAY_CSS: ComponentCssMetadata = {
  cssVars: {
    theme: {
      'animate-fade-in': 'fade-in 0.15s ease-out',
      'animate-fade-out': 'fade-out 0.15s ease-in',
      'animate-slide-in-from-top':
        'slide-in-from-top 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      'animate-slide-in-from-bottom':
        'slide-in-from-bottom 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      'animate-slide-in-from-left':
        'slide-in-from-left 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      'animate-slide-in-from-right':
        'slide-in-from-right 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      'animate-slide-out-to-top':
        'slide-out-to-top 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      'animate-slide-out-to-bottom':
        'slide-out-to-bottom 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      'animate-slide-out-to-left':
        'slide-out-to-left 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      'animate-slide-out-to-right':
        'slide-out-to-right 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
    },
  },
  css: {
    '@keyframes fade-in': {
      from: { opacity: '0' },
      to: { opacity: '1' },
    },
    '@keyframes fade-out': {
      from: { opacity: '1' },
      to: { opacity: '0' },
    },
    '@keyframes slide-in-from-top': {
      from: { transform: 'translateY(-100%)' },
      to: { transform: 'translateY(0)' },
    },
    '@keyframes slide-in-from-bottom': {
      from: { transform: 'translateY(100%)' },
      to: { transform: 'translateY(0)' },
    },
    '@keyframes slide-in-from-left': {
      from: { transform: 'translateX(-100%)' },
      to: { transform: 'translateX(0)' },
    },
    '@keyframes slide-in-from-right': {
      from: { transform: 'translateX(100%)' },
      to: { transform: 'translateX(0)' },
    },
    '@keyframes slide-out-to-top': {
      from: { transform: 'translateY(0)' },
      to: { transform: 'translateY(-100%)' },
    },
    '@keyframes slide-out-to-bottom': {
      from: { transform: 'translateY(0)' },
      to: { transform: 'translateY(100%)' },
    },
    '@keyframes slide-out-to-left': {
      from: { transform: 'translateX(0)' },
      to: { transform: 'translateX(-100%)' },
    },
    '@keyframes slide-out-to-right': {
      from: { transform: 'translateX(0)' },
      to: { transform: 'translateX(100%)' },
    },
  },
}

export const COMPONENT_CSS_MAP: Record<string, ComponentCssMetadata> = {
  accordion: {
    cssVars: {
      theme: {
        'animate-accordion-down': 'accordion-down 0.2s ease-out',
        'animate-accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
    css: {
      '@keyframes accordion-down': {
        from: { height: '0' },
        to: { height: 'var(--radix-accordion-content-height)' },
      },
      '@keyframes accordion-up': {
        from: { height: 'var(--radix-accordion-content-height)' },
        to: { height: '0' },
      },
    },
  },
  'alert-dialog': FADE_ZOOM_CSS,
  dialog: FADE_ZOOM_CSS,
  'dropdown-menu': FADE_ZOOM_CSS,
  popover: FADE_ZOOM_CSS,
  tooltip: FADE_ZOOM_CSS,
  'context-menu': FADE_ZOOM_CSS,
  menubar: FADE_ZOOM_CSS,
  'hover-card': FADE_ZOOM_CSS,
  'navigation-menu': FADE_ZOOM_CSS,
  sonner: FADE_ZOOM_CSS,
  'orbiting-circles': {
    cssVars: {
      theme: {
        'animate-orbit': 'orbit calc(var(--duration, 20) * 1s) linear infinite',
      },
    },
    css: {
      '@keyframes orbit': {
        '0%': {
          transform:
            'rotate(calc(var(--angle, 0) * 1deg)) translateY(calc(var(--radius, 120) * 1px)) rotate(calc(var(--angle, 0) * -1deg))',
        },
        '100%': {
          transform:
            'rotate(calc(var(--angle, 0) * 1deg + 360deg)) translateY(calc(var(--radius, 120) * 1px)) rotate(calc((var(--angle, 0) * -1deg) - 360deg))',
        },
      },
    },
  },
  sheet: SLIDE_OVERLAY_CSS,
  drawer: SLIDE_OVERLAY_CSS,
  toast: SLIDE_OVERLAY_CSS,
  button: {
    cssVars: {
      theme: {
        'animate-shimmer':
          'shimmer var(--shimmer-duration, 2.5s) infinite linear',
        'animate-shine': 'shine var(--shine-duration, 0.75s) ease-in-out',
        'animate-progress':
          'progress var(--progress-duration, 2s) ease-in-out infinite',
      },
    },
    css: {
      '@keyframes shimmer': {
        '0%': { transform: 'translateX(-150%) skewX(-25deg)' },
        '100%': { transform: 'translateX(150%) skewX(-25deg)' },
      },
      '@keyframes shine': {
        '100%': { left: '125%' },
      },
      '@keyframes progress': {
        '0%': { width: '0%', left: '0%' },
        '50%': { width: '100%', left: '0%' },
        '100%': { width: '0%', left: '100%' },
      },
    },
  },
  'border-beam': {
    cssVars: {
      theme: {
        'animate-border-beam':
          'border-beam var(--duration, 15s) infinite linear',
      },
    },
    css: {
      '@keyframes border-beam': {
        '100%': { 'offset-distance': '100%' },
      },
    },
  },
  marquee: {
    cssVars: {
      theme: {
        'animate-marquee': 'marquee var(--duration, 30s) linear infinite',
        'animate-marquee-reverse':
          'marquee-reverse var(--duration, 30s) linear infinite',
        'animate-marquee-vertical':
          'marquee-vertical var(--duration, 30s) linear infinite',
        'animate-marquee-vertical-reverse':
          'marquee-vertical-reverse var(--duration, 30s) linear infinite',
      },
    },
    css: {
      '@keyframes marquee': {
        from: { transform: 'translateX(0)' },
        to: { transform: 'translateX(-100%)' },
      },
      '@keyframes marquee-reverse': {
        from: { transform: 'translateX(-100%)' },
        to: { transform: 'translateX(0)' },
      },
      '@keyframes marquee-vertical': {
        from: { transform: 'translateY(0)' },
        to: { transform: 'translateY(-100%)' },
      },
      '@keyframes marquee-vertical-reverse': {
        from: { transform: 'translateY(-100%)' },
        to: { transform: 'translateY(0)' },
      },
    },
  },
  'text-glitch': {
    cssVars: {
      theme: {
        'animate-text-glitch':
          'text-glitch var(--glitch-duration, 1.5s) infinite linear alternate-reverse',
      },
    },
    css: {
      '@keyframes text-glitch': {
        '0%, 100%': {
          'clip-path': 'inset(40% 0 61% 0)',
          transform: 'skew(0.3deg)',
        },
        '20%': {
          'clip-path': 'inset(92% 0 1% 0)',
          transform: 'skew(-0.5deg)',
        },
        '40%': {
          'clip-path': 'inset(15% 0 80% 0)',
          transform: 'skew(0.8deg)',
        },
        '60%': {
          'clip-path': 'inset(80% 0 5% 0)',
          transform: 'skew(-0.2deg)',
        },
        '80%': {
          'clip-path': 'inset(5% 0 92% 0)',
          transform: 'skew(0.5deg)',
        },
      },
    },
  },
  'aurora-text': {
    cssVars: {
      theme: {
        'animate-aurora': 'aurora 8s ease-in-out infinite alternate',
      },
    },
    css: {
      '@keyframes aurora': {
        '0%': {
          'background-position': '0% 50%',
          transform: 'rotate(-5deg) scale(0.9)',
        },
        '25%': {
          'background-position': '50% 100%',
          transform: 'rotate(5deg) scale(1.1)',
        },
        '50%': {
          'background-position': '100% 50%',
          transform: 'rotate(-3deg) scale(0.95)',
        },
        '75%': {
          'background-position': '50% 0%',
          transform: 'rotate(3deg) scale(1.05)',
        },
        '100%': {
          'background-position': '0% 50%',
          transform: 'rotate(-5deg) scale(0.9)',
        },
      },
    },
  },
  'animated-shiny-text': {
    cssVars: {
      theme: {
        'animate-shiny-text': 'shiny-text 8s infinite',
      },
    },
    css: {
      '@keyframes shiny-text': {
        '0%, 90%, 100%': {
          'background-position': 'calc(-100% - var(--shiny-width)) 0',
        },
        '30%, 60%': {
          'background-position': 'calc(100% + var(--shiny-width)) 0',
        },
      },
    },
  },
  'animated-gradient-text': {
    cssVars: {
      theme: {
        'animate-gradient': 'gradient 8s linear infinite',
      },
    },
    css: {
      '@keyframes gradient': {
        to: { 'background-position': 'var(--bg-size, 300%) 0' },
      },
    },
  },
  'line-shadow-text': {
    cssVars: {
      theme: {
        'animate-line-shadow': 'line-shadow 15s linear infinite',
      },
    },
    css: {
      '@keyframes line-shadow': {
        '0%': { 'background-position': '0 0' },
        '100%': { 'background-position': '100% -100%' },
      },
    },
  },
  'typing-animation': {
    cssVars: {
      theme: {
        'animate-blink-cursor': 'blink-cursor 0.8s step-end infinite',
      },
    },
    css: {
      '@keyframes blink-cursor': {
        'from, to': { opacity: '1' },
        '50%': { opacity: '0' },
      },
    },
  },
  'input-otp': {
    cssVars: {
      theme: {
        'animate-caret-blink': 'caret-blink 1.25s ease-out infinite',
      },
    },
    css: {
      '@keyframes caret-blink': {
        '0%, 100%': { opacity: '1' },
        '50%': { opacity: '0' },
      },
    },
  },
  pagination: {
    cssVars: {
      theme: {
        'animate-page-item':
          'page-item-pop 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      },
    },
    css: {
      '@keyframes page-item-pop': {
        from: { opacity: '0', transform: 'scale(0.9) translateY(4px)' },
        to: { opacity: '1', transform: 'scale(1) translateY(0)' },
      },
    },
  },
  'shimmer-button': {
    cssVars: {
      theme: {
        'animate-shimmer-slide':
          'shimmer-slide var(--speed, 3s) ease-in-out infinite alternate',
        'animate-spin-around':
          'spin-around calc(var(--speed, 3s) * 2) infinite linear',
      },
    },
    css: {
      '@keyframes shimmer-slide': {
        to: { transform: 'translate(calc(100cqw - 100%), 0)' },
      },
      '@keyframes spin-around': {
        '0%': { transform: 'translateZ(0) rotate(0)' },
        '15%, 35%': { transform: 'translateZ(0) rotate(90deg)' },
        '65%, 85%': { transform: 'translateZ(0) rotate(270deg)' },
        '100%': { transform: 'translateZ(0) rotate(360deg)' },
      },
    },
  },
  'shine-border': {
    cssVars: {
      theme: {
        'animate-shine-border': 'shine-border var(--duration, 14s) infinite linear',
      },
    },
    css: {
      '@keyframes shine-border': {
        '0%': { 'background-position': '0% 0%' },
        '50%': { 'background-position': '100% 100%' },
        '100%': { 'background-position': '0% 0%' },
      },
    },
  },
  meteors: {
    cssVars: {
      theme: {
        'animate-meteor': 'meteor 5s linear infinite',
      },
    },
    css: {
      '@keyframes meteor': {
        '0%': { transform: 'rotate(var(--angle)) translateX(0)', opacity: '1' },
        '70%': { opacity: '1' },
        '100%': {
          transform: 'rotate(var(--angle)) translateX(-500px)',
          opacity: '0',
        },
      },
    },
  },
}

const BACKGROUNDS = new Set([
  'light-tunnel',
  'web-threads',
  'sliced-waves',
  'scanner',
  'lightfall',
  'dot-pattern',
  'grid-pattern',
  'particles',
  'meteors',
])

const BLOCKS = new Set([
  'dashboard-01',
  'dashboard-02',
  'ecommerce-01',
  'ecommerce-02',
  'chat-01',
  'auth-01',
  'crypto-glass-01',
  'pricing-01',
  'kanban-01',
])

const ANIMATIONS = new Set([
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
])

export function getRegistryCategory(
  name: string,
): 'components' | 'animations' | 'backgrounds' | 'blocks' {
  if (BACKGROUNDS.has(name)) return 'backgrounds'
  if (BLOCKS.has(name)) return 'blocks'
  if (ANIMATIONS.has(name)) return 'animations'
  return 'components'
}

export function formatComponentTitle(name: string): string {
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}
