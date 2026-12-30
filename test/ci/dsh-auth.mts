import type { DeepSeekAuth } from '@deepseek-ai/dsh-deepseek-auth'
declare const auth: DeepSeekAuth
for (const billing of ['account', 'api-key'] as const) {
  const request = { consumer: 'dsh-podwave', accepts: [billing], billing }
  const [candidate] = auth.candidates({ ...request, destination: { path: '/v1/tools/asr' } })
  if ('unresolved' in candidate || !await candidate.configured()) continue
  const grant = await auth.authorize({ ...request, destination: { url: candidate.endpoint } })
  if (grant?.kind !== billing || grant.endpoint !== candidate.endpoint) continue
  grant.headers
  grant.revoked?.aborted
  await grant.reject?.()
}
