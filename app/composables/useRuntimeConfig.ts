import { useLocalStorage } from '@vueuse/core'

export const useRuntimeConfigState = () => {
  const mode = useLocalStorage<'direct' | 'proxy'>('mode', 'direct')
  const koboldUrl = useLocalStorage('kobold-url', '')
  const storySetting = useLocalStorage('story-setting', '')

  return {
    mode,
    koboldUrl,
    storySetting,
  }
}
