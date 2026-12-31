import { Controls, Description, Heading, Primary, Stories, Title } from '@storybook/addon-docs/blocks'

/**
 * The one page of each component: every variant first, then one to try with the settings.
 * The stories have the tag '!dev', so the list on the left shows only this page.
 */
export function DocsPage() {
  return (
    <>
      <Title />
      <Description />
      <Stories includePrimary={false} title="" />
      <Heading>Try it</Heading>
      <Primary />
      {/* On a phone, the wide table scrolls in its own box. */}
      <div style={{ overflowX: 'auto' }}>
        <Controls />
      </div>
    </>
  )
}
