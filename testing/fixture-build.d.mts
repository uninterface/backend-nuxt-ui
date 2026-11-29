import type { buildFixture } from '@uninterface/testing/fixture-build'
import type backendVite from '@uninterface/backend-nuxt-ui/vite'

export const build: (
  options: Parameters<typeof buildFixture>[0],
  presentation?: Parameters<typeof backendVite>[0],
) => ReturnType<typeof buildFixture>
