import type { DeepSeekAccount } from '@deepseek-ai/dsh-deepseek-account'
declare const account: DeepSeekAccount
const grant = await account.resolveRequestCredential('https://example.invalid/v1/tools/asr')
grant?.headers
grant?.revoked.aborted
await grant?.reject()
