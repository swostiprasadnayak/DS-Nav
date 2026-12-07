import { AiChatStage } from './stage'

/* A full-window AI chat demo, framed by the docs examples in an iframe so the fixed-position mascot, ask bar and floating
   panel stay inside the example box. ?agent=atlas|mercer|iris|christy|tova|sawyer &view=askbar|floating|rail|docked */
export default async function Page({ searchParams }: { searchParams: Promise<{ agent?: string; view?: string }> }) {
  const { agent, view } = await searchParams
  return <AiChatStage agent={agent} view={view} />
}
