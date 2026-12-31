import { Controls, Description, Heading, Primary, Stories, Title } from '@storybook/addon-docs/blocks'

/** The Docs page of each component: every variant first, then one to try with the settings. */
export function DocsPage() {
  return (
    <>
      <Title />
      <Description />
      <Stories includePrimary={false} title="" />
      <Heading>Try it</Heading>
      <Primary />
      <Controls />
    </>
  )
}
