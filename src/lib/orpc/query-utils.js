import { createTanstackQueryUtils } from '@orpc/tanstack-query'
import { rpcClient } from '@/lib/orpc/client'

export const orpc = createTanstackQueryUtils(rpcClient)
