import type { TpPlugin } from 'tweakpane'
import { TweakpaneTextareaPlugin } from './plugin'
import pluginCss from './styles/plugin.scss?inline'

export const id = 'textarea'

// Keep the public type explicit. Without it, unicorn/prefer-export-from rewrites this as a
// re-export of the ?inline module, and the bundled .d.ts then imports a chunk that is not shipped.
// eslint-disable-next-line ts/no-unnecessary-type-annotations
export const css: string = pluginCss

// Export your plugin(s) as constant `plugins`
export const plugins: TpPlugin[] = [TweakpaneTextareaPlugin]

export type { TextareaPluginInputParams } from './plugin'
