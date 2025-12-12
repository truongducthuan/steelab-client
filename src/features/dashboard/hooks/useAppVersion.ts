import { useQuery } from '@tanstack/react-query'
import { getAppVersion } from '../api/system'

export function useAppVersion() {
  return useQuery({
    queryKey: ['app', 'version'],
    queryFn: getAppVersion,
    staleTime: Infinity // Version doesn't change during runtime
  })
}
