import type { ComponentDocs } from '../component-guides'

// New in the DS (Dec 2026). A Card (compact): header with AgentMark sm + "Ask {agentName}" (15px) and, once asked,
// "New question"; body with the context line and the chat's 38px suggestion chips, or the question bubble, the answer
// (AgentMessageBubble), the verification line and actions; footer with the chat panel's composer (Enter sends,
// Shift+Enter new line, grows to 5 lines). The caller owns the answer: question, answer, isThinking, error, onAsk.
// Paperclip only with onAttach. Picking a prompt moves focus to the question box.
export const agentAskCard: ComponentDocs = {
  guide: {
    useFor: ['Questions about one record, in the page beside it.'],
    avoid: [
      { when: 'A long conversation', use: 'AI chat · V1 Right side panel', slug: 'agent-chat-panel', source: 'proposed' },
      { when: 'A question from anywhere', use: 'Agent Ask Bar', slug: 'agent-ask-bar', source: 'proposed' },
      { when: 'One canned explanation', use: 'Agent Explain Popover', slug: 'agent-explain-popover', source: 'proposed' },
    ],
    rules: [
      { text: 'Three or four prompts, about this record.', source: 'proposed' },
      { text: 'Show a verification line on every answer built on data.', source: 'proposed' },
      { text: 'Pass `onReset` so people can start over.', source: 'code' },
      { text: 'On failure, say so and pass `onRetry`.', source: 'code' },
      { text: 'Actions open things. The agent explains; people decide.', source: 'proposed' },
    ],
    doDont: [
      { do: 'Prompts about this record.', dont: 'Generic prompts for any page.' },
      { do: 'Answer with its verification line.', dont: 'A figure with no source.' },
    ],
    replaces: [
      { portal: 'Agent portal · record pages', built: 'ContextualAskPanel', fix: '`AgentAskCard`.', source: 'proposed' },
      { portal: 'Allison · opportunity review', built: 'AskMercerPanel (docked)', fix: '`AgentAskCard` in the page.', source: 'proposed' },
    ],
    related: ['agent-chat-panel', 'agent-mark', 'agent-ask-bar'],
  },
  a11y: {
    builtIn: [
      'A region named “Ask Iris”.',
      'The answer is read out when it arrives.',
      'A failed answer is announced.',
      'Picking a prompt moves focus to the question box.',
      'Send is off until there is text.',
    ],
    yourJob: ['Keep prompts short and clear.', 'Name sources in words, not only codes.'],
    specs: [
      { item: 'Prompt', spec: '38px tall, full width' },
      { item: 'Question box', spec: 'Grows to 5 lines' },
      { item: 'Verified', spec: 'Green tick and the word' },
      { item: 'Not verified', spec: 'Grey sign and the word' },
      { item: 'Motion', spec: 'Typing dots while it answers' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Prompts, then the question box, then Send.' },
      { key: 'Enter', does: 'Sends the question.' },
      { key: 'Shift + Enter', does: 'New line.' },
    ],
    screenReader: [
      { when: 'Card', reads: '“Ask Iris, region”', ok: true },
      { when: 'Question box', reads: '“Ask Iris a question, edit text”', ok: true },
      { when: 'Thinking', reads: '“Thinking”', ok: true },
      { when: 'Source chip', reads: '“C1”', ok: false },
    ],
    doDont: [{ do: 'Verified in words and a tick.', dont: 'Colour alone for verified.' }],
    gaps: ['Source chips read their short code (“C1”); the source is only on hover.'],
    check: ['Tab to a prompt, press Enter: the answer is read, focus is in the box.', 'Type and press Enter: it sends.', 'Fail an answer: “Try again” works by keyboard.'],
    forClaude: [
      '`<AgentAskCard agentName="Iris" agent="iris" suggestions={[…]} onAsk={ask} question={q} answer={a} isThinking={busy} verification={{ isVerified: true, sources }} onReset={clear} />`.',
      'Controlled: the card never answers by itself. `error` + `onRetry` for failures; `actions` for buttons under the answer; `onAttach` shows the paperclip.',
      'Built from the chat panel’s chips and composer (ChatComposer.tsx), AgentMessageBubble and AgentCitationChips. Don’t fork them.',
    ],
  },
  anatomy: {
    diagrams: [
      { title: 'Asking', parts: [
        { name: 'Header', note: 'Agent mark and “Ask Iris”.' },
        { name: 'Context', note: 'One line on the record.' },
        { name: 'Prompts', note: 'Suggested questions.' },
        { name: 'Question box', note: 'The chat’s composer.' },
      ] },
      { title: 'Answered', parts: [
        { name: 'New question', note: 'Back to the prompts.' },
        { name: 'Question', note: 'The person’s question.' },
        { name: 'Answer', note: 'Under the agent’s name.' },
        { name: 'Verification', note: 'Verified or not, and sources.' },
      ] },
    ],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Card', 'Compact: 16px sides, 16px corners'], ['Header', '20px mark, 15px title, line under'], ['Prompts', '38px, 8px apart'], ['Body', 'Scrolls when the card has a set height'], ['Question box', '2 lines, grows to 5']] }],
  },
}
