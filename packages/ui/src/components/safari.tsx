'use client'

import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const SAFARI_WIDTH = 1203
const SAFARI_HEIGHT = 753
const SCREEN_X = 1
const SCREEN_Y = 52
const SCREEN_WIDTH = 1200
const SCREEN_HEIGHT = 700

const LEFT_PCT = (SCREEN_X / SAFARI_WIDTH) * 100
const TOP_PCT = (SCREEN_Y / SAFARI_HEIGHT) * 100
const WIDTH_PCT = (SCREEN_WIDTH / SAFARI_WIDTH) * 100
const HEIGHT_PCT = (SCREEN_HEIGHT / SAFARI_HEIGHT) * 100

const safariVariants = tv({
  base: 'relative inline-block w-full align-middle leading-none transition-all',
  variants: {
    variant: {
      default: 'drop-shadow-sm',
      glass: 'drop-shadow-[0_12px_32px_rgba(56,189,248,0.16)]',
      glow: 'drop-shadow-[0_0_24px_rgba(168,85,247,0.28)]',
      retro:
        'shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] dark:shadow-[5px_5px_0px_0px_rgba(255,255,255,1)] rounded-none',
      cyberpunk: 'drop-shadow-[0_0_18px_rgba(16,185,129,0.3)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface SafariProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof safariVariants> {
  url?: string
  imageSrc?: string
  videoSrc?: string
  mode?: 'default' | 'simple'
}

const Safari = React.forwardRef<HTMLDivElement, SafariProps>(
  (
    {
      imageSrc,
      videoSrc,
      url = 'vibe-ui.dev',
      mode = 'default',
      variant = 'default',
      children,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const rawId = React.useId().replace(/:/g, '')
    const punchId = `safari-punch-${rawId}`
    const clipId = `safari-clip-${rawId}`

    const hasVideo = Boolean(videoSrc)
    const hasCustomContent = Boolean(children)
    const hasViewport = hasVideo || Boolean(imageSrc) || hasCustomContent

    const frameFillClass =
      variant === 'cyberpunk'
        ? 'fill-emerald-950/90'
        : variant === 'retro'
          ? 'fill-foreground'
          : variant === 'glow'
            ? 'fill-purple-500/35 dark:fill-purple-500/30'
            : variant === 'glass'
              ? 'fill-sky-200/70 dark:fill-sky-500/20'
              : 'fill-[#E5E5E5] dark:fill-[#404040]'

    const barFillClass =
      variant === 'cyberpunk'
        ? 'fill-black'
        : variant === 'retro'
          ? 'fill-background'
          : variant === 'glass'
            ? 'fill-white/80 dark:fill-zinc-900/75'
            : 'fill-white dark:fill-[#262626]'

    const pillFillClass =
      variant === 'cyberpunk'
        ? 'fill-emerald-500/15'
        : variant === 'glow'
          ? 'fill-purple-500/15'
          : 'fill-[#E5E5E5] dark:fill-[#404040]'

    const textColor =
      variant === 'cyberpunk'
        ? '#34d399'
        : variant === 'glow'
          ? '#c084fc'
          : '#A3A3A3'

    return (
      <div
        ref={ref}
        data-slot="safari"
        data-variant={variant}
        data-mode={mode}
        className={cn(safariVariants({ variant }), className)}
        style={{
          aspectRatio: `${SAFARI_WIDTH}/${SAFARI_HEIGHT}`,
          ...style,
        }}
        {...props}
      >
        {hasVideo && (
          <div
            className="pointer-events-none absolute z-0 overflow-hidden"
            style={{
              left: `${LEFT_PCT}%`,
              top: `${TOP_PCT}%`,
              width: `${WIDTH_PCT}%`,
              height: `${HEIGHT_PCT}%`,
              borderRadius: variant === 'retro' ? '0' : '0 0 11px 11px',
            }}
          >
            <video
              className="block size-full object-cover"
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />
          </div>
        )}

        {!hasVideo && imageSrc && (
          <div
            className="pointer-events-none absolute z-0 overflow-hidden"
            style={{
              left: `${LEFT_PCT}%`,
              top: `${TOP_PCT}%`,
              width: `${WIDTH_PCT}%`,
              height: `${HEIGHT_PCT}%`,
              borderRadius: variant === 'retro' ? '0' : '0 0 11px 11px',
            }}
          >
            <img
              src={imageSrc}
              alt={url || 'Safari preview'}
              className="block size-full object-cover object-top"
            />
          </div>
        )}

        {!hasVideo && !imageSrc && hasCustomContent && (
          <div
            data-slot="safari-content"
            className="absolute z-20 overflow-auto bg-background text-foreground"
            style={{
              left: `${LEFT_PCT}%`,
              top: `${TOP_PCT}%`,
              width: `${WIDTH_PCT}%`,
              height: `${HEIGHT_PCT}%`,
              borderRadius: variant === 'retro' ? '0' : '0 0 11px 11px',
            }}
          >
            {children}
          </div>
        )}

        <svg
          viewBox={`0 0 ${SAFARI_WIDTH} ${SAFARI_HEIGHT}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-0 z-10 size-full"
          style={{ transform: 'translateZ(0)' }}
          aria-hidden="true"
        >
          <defs>
            <mask id={punchId} maskUnits="userSpaceOnUse">
              <rect
                x="0"
                y="0"
                width={SAFARI_WIDTH}
                height={SAFARI_HEIGHT}
                fill="white"
              />
              <path
                d="M1 52H1201V741C1201 747.075 1196.08 752 1190 752H12C5.92486 752 1 747.075 1 741V52Z"
                fill="black"
              />
            </mask>
            <clipPath id={clipId}>
              <rect width={SAFARI_WIDTH} height={SAFARI_HEIGHT} fill="white" />
            </clipPath>
          </defs>

          <g
            clipPath={`url(#${clipId})`}
            mask={hasViewport ? `url(#${punchId})` : undefined}
          >
            <path
              d="M0 52H1202V741C1202 747.627 1196.63 753 1190 753H12C5.37258 753 0 747.627 0 741V52Z"
              className={frameFillClass}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M0 12C0 5.37258 5.37258 0 12 0H1190C1196.63 0 1202 5.37258 1202 12V52H0L0 12Z"
              className={frameFillClass}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M1.06738 12C1.06738 5.92487 5.99225 1 12.0674 1H1189.93C1196.01 1 1200.93 5.92487 1200.93 12V51H1.06738V12Z"
              className={barFillClass}
            />
            <circle cx="27" cy="25" r="6" className="fill-rose-500/80" />
            <circle cx="47" cy="25" r="6" className="fill-amber-400/80" />
            <circle cx="67" cy="25" r="6" className="fill-emerald-500/80" />
            <path
              d="M286 17C286 13.6863 288.686 11 292 11H946C949.314 11 952 13.6863 952 17V35C952 38.3137 949.314 41 946 41H292C288.686 41 286 38.3137 286 35V17Z"
              className={pillFillClass}
            />
            <g className="mix-blend-luminosity">
              <path
                d="M566.269 32.0852H572.426C573.277 32.0852 573.696 31.6663 573.696 30.7395V25.9851C573.696 25.1472 573.353 24.7219 572.642 24.6521V23.0842C572.642 20.6721 571.036 19.5105 569.348 19.5105C567.659 19.5105 566.053 20.6721 566.053 23.0842V24.6711C565.393 24.7727 565 25.1917 565 25.9851V30.7395C565 31.6663 565.418 32.0852 566.269 32.0852ZM567.272 22.97C567.272 21.491 568.211 20.6785 569.348 20.6785C570.478 20.6785 571.423 21.491 571.423 22.97V24.6394L567.272 24.6458V22.97Z"
                fill={textColor}
              />
            </g>
            <text
              x="582"
              y="30"
              fill={textColor}
              fontSize="12"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {url}
            </text>
            {mode === 'default' && (
              <>
                <path
                  d="M936.273 24.9766C936.5 24.9766 936.68 24.9062 936.82 24.7578L940.023 21.5312C940.195 21.3594 940.273 21.1719 940.273 20.9531C940.273 20.7422 940.188 20.5391 940.023 20.3828L936.82 17.125C936.68 16.9688 936.5 16.8906 936.273 16.8906C935.852 16.8906 935.516 17.2422 935.516 17.6719C935.516 17.8828 935.594 18.0547 935.727 18.2031L937.594 20.0312C937.227 19.9766 936.852 19.9453 936.477 19.9453C932.609 19.9453 929.516 23.0391 929.516 26.9141C929.516 30.7891 932.633 33.9062 936.5 33.9062C940.375 33.9062 943.484 30.7891 943.484 26.9141C943.484 26.4453 943.156 26.1094 942.688 26.1094C942.234 26.1094 941.93 26.4453 941.93 26.9141C941.93 29.9297 939.516 32.3516 936.5 32.3516C933.492 32.3516 931.07 29.9297 931.07 26.9141C931.07 23.875 933.469 21.4688 936.477 21.4688C936.984 21.4688 937.453 21.5078 937.867 21.5781L935.734 23.6875C935.594 23.8281 935.516 24 935.516 24.2109C935.516 24.6406 935.852 24.9766 936.273 24.9766Z"
                  fill={textColor}
                />
                <path
                  d="M1134 33.0156C1134.49 33.0156 1134.89 32.6094 1134.89 32.1484V27.2578H1139.66C1140.13 27.2578 1140.54 26.8594 1140.54 26.3672C1140.54 25.8828 1140.13 25.4766 1139.66 25.4766H1134.89V20.5859C1134.89 20.1172 1134.49 19.7188 1134 19.7188C1133.52 19.7188 1133.11 20.1172 1133.11 20.5859V25.4766H1128.34C1127.88 25.4766 1127.46 25.8828 1127.46 26.3672C1127.46 26.8594 1127.88 27.2578 1128.34 27.2578H1133.11V32.1484C1133.11 32.6094 1133.52 33.0156 1134 33.0156Z"
                  fill={textColor}
                />
                <path
                  d="M143.914 32.5938C144.094 32.7656 144.312 32.8594 144.562 32.8594C145.086 32.8594 145.492 32.4531 145.492 31.9375C145.492 31.6797 145.391 31.4453 145.211 31.2656L139.742 25.9219L145.211 20.5938C145.391 20.4141 145.492 20.1719 145.492 19.9219C145.492 19.4062 145.086 19 144.562 19C144.312 19 144.094 19.0938 143.922 19.2656L137.844 25.2031C137.625 25.4062 137.516 25.6562 137.516 25.9297C137.516 26.2031 137.625 26.4375 137.836 26.6484L143.914 32.5938Z"
                  fill={textColor}
                />
                <path
                  d="M168.422 32.8594C168.68 32.8594 168.891 32.7656 169.07 32.5938L175.148 26.6562C175.359 26.4375 175.469 26.2109 175.469 25.9297C175.469 25.6562 175.367 25.4141 175.148 25.2109L169.07 19.2656C168.891 19.0938 168.68 19 168.422 19C167.898 19 167.492 19.4062 167.492 19.9219C167.492 20.1719 167.602 20.4141 167.773 20.5938L173.25 25.9375L167.773 31.2656C167.594 31.4531 167.492 31.6797 167.492 31.9375C167.492 32.4531 167.898 32.8594 168.422 32.8594Z"
                  fill={textColor}
                />
              </>
            )}
          </g>
        </svg>
      </div>
    )
  },
)
Safari.displayName = 'Safari'

export { Safari, safariVariants }
