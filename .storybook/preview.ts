import type { Preview } from '@storybook/react-vite'
import '../tokens/tokens.css'
import '../tokens/base.css'
import { DocsPage } from './DocsPage'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    docs: { page: DocsPage },
    /* Small parts first, then the parts that are made from them. */
    options: { storySort: { order: ['Components', ['Button', 'Radio group', 'Preview', 'Card', 'Drawer']] } },
  },
}
export default preview
