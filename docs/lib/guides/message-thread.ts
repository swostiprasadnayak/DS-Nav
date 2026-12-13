import type { ComponentDocs } from '../component-guides'

// MessageThread is new (Dec 2026); AgentEmailThread is now a thin wrapper over it (tone="agent").
// Hand-built in the supply-chain family (EmailThread, 6 uses) and Baladna (ConversationTimeline).
// Entries are <li> cards in an <ol> named "Thread"; groups are role="group" named by the subject.
// Compose boxes: focus moves to the field on open, Escape cancels, focus goes back to the button.
// Body text grey on white 7.6 : 1; note text near-black on the grey note fill 18 : 1 (computed).
export const messageThread: ComponentDocs = {
  guide: {
    useFor: [
      'The emails, calls and notes behind a record, newest first.',
      'Replying or adding a note without leaving the record.',
    ],
    avoid: [
      { when: 'Who changed what, and when', use: 'Panel Timeline', slug: 'panel-timeline', source: 'proposed' },
      { when: 'A chat with an agent', use: 'AI chat · V1 Right side panel', slug: 'agent-chat-panel', source: 'proposed' },
    ],
    options: [
      { title: 'Entries', rows: [
        { value: 'email', when: 'Mail in or out. Arrow shows the way.', source: 'code' },
        { value: 'call', when: 'A call, with outcome, length and a folded transcript.', source: 'code' },
        { value: 'note', when: 'A person’s note. Grey card.', source: 'code' },
      ] },
      { title: 'Options', rows: [
        { value: 'groupBySubject', when: 'One group per subject. “Re:” is ignored.', source: 'code' },
        { value: 'compose.onSend', when: 'Adds a reply box at the top.', source: 'code' },
        { value: 'compose.onAddNote', when: 'Adds a note box at the top.', source: 'code' },
        { value: 'tone="agent"', when: 'The agent’s own mail and calls in purple.', source: 'code' },
        { value: 'isLoading', when: 'Three grey placeholder cards.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'Newest at the top. The reply box sits above it.', source: 'code' },
      { text: 'No reply or note button without its handler.', source: 'code' },
      { text: 'Group by subject once a record has two or more subjects.', source: 'proposed' },
      { text: 'Subjects that differ in wording? Give them one `topic`.', source: 'code' },
      { text: 'Purple only for the agent’s own entries (`tone="agent"`).', source: 'team' },
      { text: 'Send is a primary button. Not the Christy one.', source: 'proposed' },
    ],
    doDont: [
      { do: 'Grouped by subject, newest first.', dont: 'Mixed subjects, oldest first.' },
      { do: 'Neutral for a person’s thread.', dont: 'Purple on a thread with no agent.' },
    ],
    replaces: [
      { portal: 'Supply chain demo · /service/action-center, /logistics, /buying/orders, /service/orders/[id]', built: 'EmailThread', fix: '`MessageThread` with `compose`.', source: 'code' },
      { portal: 'Baladna AP', built: 'ConversationTimeline', fix: 'Dead code. Use `MessageThread`.', source: 'code' },
    ],
    related: ['panel-timeline', 'textarea', 'agent-chat-panel'],
  },
  a11y: {
    builtIn: [
      'A list, named “Thread”. Each group is named by its subject.',
      'Arrows, phone and note icons are named: Sent, Received, Call, Note.',
      'The transcript button says if it is open.',
      'Opening a box moves focus into it. Escape closes it and returns focus.',
      'Loading is announced once.',
    ],
    yourJob: [
      'Write times so they read well aloud: “Tue 15:20”.',
      'If a send fails, pass the error. It shows under the field and is read with it.',
      'Add the sent reply or note to the thread yourself.',
    ],
    specs: [
      { item: 'Entry', spec: '10px corners, 12 × 10px inside' },
      { item: 'From, when', spec: '12px. Time grey 7.6 : 1' },
      { item: 'Subject', spec: '13px medium' },
      { item: 'Body', spec: '13px grey. 7.6 : 1' },
      { item: 'Buttons', spec: 'Outline and primary, sm' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Reply, Add a note, transcript buttons, then the box.' },
      { key: 'Enter / Space', does: 'Opens a box or a transcript.' },
      { key: 'Escape', does: 'Closes the open box.' },
    ],
    screenReader: [
      { when: 'An email', reads: '“Received, Jordan Park, Mon 14:32, Re: PO-1001 ship week, …”', ok: true },
      { when: 'A group', reads: 'The subject, then its entries as a list', ok: true },
      { when: 'Send fails', reads: 'The error, read with the field', ok: true },
    ],
    doDont: [{ do: 'Box heading names who you write to.', dont: 'A box with no heading.' }],
    check: ['Open Reply with the keyboard, type, send.', 'Escape: focus goes back to Reply.', 'Screen reader on: each entry says sent or received.'],
    forClaude: [
      '`<MessageThread entries={entries} groupBySubject compose={{ replyTo: "Jordan Park", draft, onSend, onAddNote }} />`.',
      'Entry: { id, kind: "email" | "call" | "note", outbound?, from, to?, when, subject?, body, topic?, citedAs?, outcome?, durationMin?, automated?, turns? }. Entries come oldest first; newestFirst (default true) reverses.',
      'compose: { mode?, onModeChange?, replyTo?, draft?, onSend?, onAddNote?, isSending?, error?, isDisabled? }. mode unset = the thread opens and closes boxes itself: after a submit the box stays open while isSending is true or error is set, and closes once neither is (clear error when sending again). Set mode to control the boxes yourself. A box open on first render does not take focus; one opened later focuses its field.',
      'With no compose, grouping, loading or emptyText the output is one <ol aria-label="Thread">, as AgentEmailThread drew before. AgentEmailThread = MessageThread tone="agent".',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Message Thread', parts: [
      { name: 'Compose', note: 'Reply and Add a note, dashed.' },
      { name: 'Subject', note: 'Group heading and count.' },
      { name: 'Entry', note: 'Icon, from, when.' },
      { name: 'Note', note: 'Grey card.' },
    ] }],
    specs: [
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Entry gap', '8px'], ['Group gap', '16px'], ['Entry corners', '10px'], ['Compose box', '12px corners, 12px inside, grey fill'], ['Launchers', '12px corners, dashed border, 140px min'], ['Placeholder', '76px high, ×3']] },
    ],
  },
}
