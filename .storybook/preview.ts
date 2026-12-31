import type { Preview } from '@storybook/react-vite'
import '../tokens/tokens.css'
import '../tokens/base.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: { layout: 'padded', controls: { expanded: true } },
}
export default preview
