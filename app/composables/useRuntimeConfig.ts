import { useLocalStorage } from '@vueuse/core'

export const useRuntimeConfigState = () => {
  const mode = useLocalStorage<'direct' | 'proxy'>('mode', 'direct')
  const apiUrl = useLocalStorage('api-url', '')
  const apiImgUrl = useLocalStorage('api-img-url', '')
  const storySetting = useLocalStorage('story-setting', '')

  return {
    mode,
    apiUrl,
    apiImgUrl,
    storySetting,
  }
}
