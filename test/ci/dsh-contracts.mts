// 仅用 tsc --noEmit 核对官方 npm 包，不启动服务或产生调用费用。
import type { Context } from '@deepseek-ai/cordis'
import type { SessionId } from '@deepseek-ai/dsh-session'
import type {} from '@deepseek-ai/dsh-host-webserver'
import type {} from '@deepseek-ai/dsh-workspace'
import type {} from '@deepseek-ai/dsh-working-directory'
import type {} from '@deepseek-ai/dsh-llm'
import type {} from '@deepseek-ai/dsh-agent-default-model'
import type {} from '@deepseek-ai/dsh-experimental-speech-to-text'
import type {} from '@deepseek-ai/dsh-deepseek-account'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'

declare const ctx: Context
declare const signal: AbortSignal
declare const sessionId: SessionId
ctx.webServer.register({ kind: 'prefix', path: '/podwave', auth: 'required', handler: async () => {} })
ctx.on('session/created', session => {
  const cwd: string = ctx.workingDirectory.get(session)
  const remote = ctx.workingDirectory.host(session)?.cwd
})

type Registry = Context['workspaceRegistry']
type Workspace = ReturnType<Registry['list']>[number]
type Directories = Workspace extends { path: string } ? Registry : {
  list(): readonly { defaultEnvironmentId: string }[]
  environments: {
    get(id: string): { resources: readonly { kind: 'dir'; path: string }[] } | undefined
    mainDirectory(id: string): string
  }
}
const registry: Directories = ctx.workspaceRegistry
const selection = ctx.agentDefaultModel.currentSelection()
const provider = ctx.llm.listProviders()[0].id
const model = (await ctx.llm.listModels(provider))[0].id
const call = await ctx.llm.prepareCall({ provider, model, maxTokens: 1024 }, signal, controls => controls)
call.stream({ ...call.config, system: '', messages: [{ role: 'user', content: [{ type: 'text', text: '' }] }], sessionId, signal })
const speech = ctx.speechToText
const recognizer = speech.snapshot().providers[0]
const phase = recognizer.preparation.phase
const spec = speech.resolve({ audio: new Uint8Array(), providerId: recognizer.id, language: 'auto' })
const text: string = (await speech.transcribe(spec, signal)).text

// 客户端是另一份 Context；只检查插件实际依赖的三个插槽及注册参数。
declare const client: Context
const panel = () => null
client.slots.inject('main', () => client.slots.register({ name: 'main', key: 'podwave' }, panel))
client.slots.inject('sidebar.panellist', () => client.slots.register({ name: 'sidebar.panellist', id: 'podwave', order: 8, label: () => 'Podwave' }, panel))
client.slots.inject('settings.section', () => client.slots.register({ name: 'settings.section', id: 'podwave', order: 40, label: () => 'Podwave' }, panel))
