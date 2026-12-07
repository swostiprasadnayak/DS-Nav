import type { Preview } from '@storybook/react-vite'
import { withThemeByClassName } from '@storybook/addon-themes'
import './preview.css'

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    options: { storySort: { order: ['Foundations', 'Components', ['AI chat', ['V1 Right side panel (primary)', 'V2 Dock chat', '*'], '*'], 'UnifyApps'] } },
  },
  decorators: [
    // Scopes Tailwind's reset to the story (preview.css); display: contents, so it doesn't affect layout.
    (Story) => (
      <div className="ds-story">
        <Story />
      </div>
    ),
    // tokens.css keys dark mode off a .dark class on an ancestor.
    withThemeByClassName({ themes: { light: '', dark: 'dark' }, defaultTheme: 'light' }),
  ],
  tags: ['autodocs'],
}

export default preview
