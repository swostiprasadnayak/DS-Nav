import type { Preview } from '@storybook/react-vite'
import { withThemeByClassName } from '@storybook/addon-themes'
import './preview.css'

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    options: { storySort: { order: ['Foundations', 'Components', 'UnifyApps'] } },
  },
  decorators: [
    // tokens.css keys dark mode off a .dark class on an ancestor.
    withThemeByClassName({ themes: { light: '', dark: 'dark' }, defaultTheme: 'light' }),
  ],
  tags: ['autodocs'],
}

export default preview
