import type {StructureResolver} from 'sanity/structure'
import {CogIcon, HomeIcon} from '@sanity/icons'

const SINGLETONS = ['siteSettings', 'homePage']

function createSingleton(
  S: Parameters<StructureResolver>[0],
  typeName: string,
  title: string,
  icon: typeof CogIcon
) {
  return S.listItem()
    .title(title)
    .icon(icon)
    .child(
      S.document()
        .schemaType(typeName)
        .documentId(typeName)
        .title(title)
    )
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      createSingleton(S, 'siteSettings', 'Site Settings', CogIcon),
      createSingleton(S, 'homePage', 'Home Page', HomeIcon),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !SINGLETONS.includes(listItem.getId() as string)
      ),
    ])
