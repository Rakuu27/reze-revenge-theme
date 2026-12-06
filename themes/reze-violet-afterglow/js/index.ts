/**
 * Reze — Violet Afterglow
 * Native Revenge Themes API implementation.
 *
 * The legacy JSON theme remains at the repository root for import through
 * the Legacy Themes plugin. This plugin registers the same palette through
 * the current Themes API.
 */
/// <reference types="@revenge-mod/themes-api" />

import { Tokens } from '@revenge-mod/discord/common/tokens'
import type { ThemeColors } from '@revenge-mod/themes-api/types'

const palette: Record<string, string> = {
  BACKGROUND_BASE_LOWEST: '#100B17',
  BACKGROUND_BASE_LOWER: '#171020',
  BACKGROUND_BASE: '#21162D',
  BACKGROUND_BASE_HIGH: '#281B36',
  BACKGROUND_BASE_HIGHEST: '#30203F',
  BACKGROUND_SURFACE: '#21162D',
  BACKGROUND_SURFACE_HOVER: '#342342',
  BACKGROUND_SURFACE_ACTIVE: '#493052',
  TEXT_DEFAULT: '#F5E8F4',
  TEXT_MUTED: '#C3A7C5',
  TEXT_LINK: '#FF91C8',
  TEXT_BRAND: '#D59BEA',
  TEXT_DANGER: '#FF789F',
  INTERACTIVE_NORMAL: '#DDB6EF',
  INTERACTIVE_HOVER: '#F2B8E7',
  INTERACTIVE_ACTIVE: '#FFE7FA',
  INTERACTIVE_MUTED: '#80658D',
  BORDER_SUBTLE: '#493052',
  BRAND_500: '#B47BD4',
  BRAND_560: '#985FC0',
  PRIMARY_500: '#70428F',
}

function supportedPalette(): Record<string, string> {
  const available = new Set(Object.keys(Tokens.SemanticColor))
  const result: Record<string, string> = {}
  for (const [name, color] of Object.entries(palette)) {
    if (available.has(name)) result[name] = color
  }
  return result
}

export default plugin({
  preInit({ themes }) {
    themes.registerGroup('reze', {
      name: 'Reze — Violet Afterglow',
      description: 'Dark plum, electric violet and cherry-blossom pink.',
    })

    themes.registerTheme('reze', 'violet-afterglow', {
      name: 'Violet Afterglow',
      getColors: (): ThemeColors => {
        const colors = supportedPalette()
        return {
          semantic: {
            dark: colors,
            darker: colors,
            light: colors,
            midnight: colors,
          },
          raw: {
            PRIMARY_100: '#FCEBFA',
            PRIMARY_200: '#E9C9F0',
            PRIMARY_300: '#C99AE2',
            PRIMARY_360: '#B47BD4',
            PRIMARY_400: '#985FC0',
            PRIMARY_500: '#70428F',
            PRIMARY_600: '#21162D',
            PRIMARY_630: '#281B36',
            PRIMARY_660: '#30203F',
            PRIMARY_700: '#171020',
            PRIMARY_800: '#100B17',
            BRAND_260: '#F2B8E7',
            BRAND_360: '#D59BEA',
            BRAND_500: '#B47BD4',
            BRAND_560: '#985FC0',
          },
        }
      },
      background: {
        path: 'https://i.pinimg.com/1200x/3b/89/95/3b899550fc67929b2dc64140e1151deb.jpg',
        opacity: 1,
        blur: 0,
        dimming: 0.35,
      },
    })
  },
})
