// sanity.config.ts
import { defineConfig, buildLegacyTheme, useClient } from 'sanity'
import { schemaTypes } from './schemaTypes'
import { presentationTool, defineLocations } from 'sanity/presentation'
import deskStructure from './structure/deskStructure'
import { structureTool } from 'sanity/structure'
import seofields from 'sanity-plugin-seofields'
// @ts-ignore
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
import { workflowManager } from '@multidots/sanity-plugin-workflow-manager'
import { AligooLogo } from './components/Logo'
import { CustomNavbar } from './components/CustomNavbar'
import { PortableTextPlugins } from './plugins/pte/heading-shortcuts'
import { EarthAmericasIcon } from '@sanity/icons'
import { tableOfContentsPlugin } from 'sanity-plugin-table-of-contents'

const aligooTheme = buildLegacyTheme({
  /* Brand colors */
  '--brand-primary': '#E63939',
  '--focus-color': '#E63939',

  /* Typography settings */
  '--main-navigation-color': '#1f2937',
  '--main-navigation-color--inverted': '#ffffff',

  /* Button and State colors */
  '--state-info-color': '#E63939',
  '--state-success-color': '#10B981',
  '--state-warning-color': '#F59E0B',
  '--state-danger-color': '#EF4444',
} as any)

export default defineConfig([
  {
    name: 'production',
    title: 'Production',
    projectId: 'mcpko9lw',
    dataset: 'production',
    basePath: '/studio',

    icon: AligooLogo,
    logo: AligooLogo,
    mediaLibrary: {
      enabled: true,
    },

    plugins: [

      tableOfContentsPlugin({
        fieldNames: ['body_en', 'body_am', 'body', 'content'], // array and Portable Text fields to include in the TOC
        documentTypes: ['post'], // document types that get the TOC inspector
      }),
      seofields(),
      structureTool({
        structure: deskStructure,
      }),
      presentationTool({
        previewUrl: {
          origin: 'https://aligoo-digital.agency',
          previewMode: {
            enable: '/api/draft-mode/enable',
          },
        },
        resolve: {
          mainDocuments: [
            {
              route: '/en/blog/:slug',
              filter: `_type == "post" && slug.current == $slug`,
            },
          ],
          locations: {
            post: defineLocations({
              select: {
                title: 'title',
                slug: 'slug.current',
              },
              resolve: (doc) => ({
                locations: [
                  {
                    title: (doc && doc.title) ? doc.title : 'Untitled',
                    href: `/en/blog/${(doc && doc.slug) ? doc.slug : ''}`,
                  },
                ],
              }),
            }),
          },
        },
      }),
      workflowManager({
        // Define your workflow states
        states: [
          {
            id: 'draft',
            title: 'Draft',
            color: 'primary',
            transitions: ['review']
          },
          {
            id: 'review',
            title: 'In Review',
            color: 'warning',
            transitions: ['approved', 'changes-requested'],
            requireAssignment: true
          },
          {
            id: 'approved',
            title: 'Approved',
            color: 'success',
            requireAssignment: true,
            requireValidation: true
          }
        ],
        // Apply workflow ONLY to these two document types
        schemaTypes: ['post', 'caseStudy'],

        // Optional: Enable user assignment (if you have users in Sanity)
        enableAssignment: true,

        // Optional: Show publishing calendar
        showCalendar: true,
      }),
    ],

    schema: { types: schemaTypes as any, },
    theme: aligooTheme,
    studio: {
      components: {
        logo: AligooLogo,
        navbar: CustomNavbar,        // This replaces the default navbar
      },
    },

    form: {
      components: {
        portableText: {
          plugins: PortableTextPlugins,
        },
      },
    },

    document: {
      actions: (prev, context) => {
        if (context.schemaType !== 'post') return prev
        return prev.map((action: any) => {
          if (action.action !== 'publish') return action
          const OriginalAction = action
          // Wrap in a component so we can use hooks (useClient)
          const WrappedAction = (props: any) => {
            const client = useClient({ apiVersion: '2025-01-01' })
            const originalResult = OriginalAction(props)
            if (!originalResult) return originalResult
            return {
              ...originalResult,
              onHandle: async () => {
                // Sync title_en → title before publishing
                const doc = props.draft ?? props.published
                if (doc && (doc as Record<string, unknown>).title_en) {
                  try {
                    await client
                      .patch(doc._id)
                      .set({ title: (doc as Record<string, unknown>).title_en })
                      .commit()
                  } catch (err) {
                    console.warn('Title sync failed:', err)
                  }
                }
                if (originalResult.onHandle) {
                  await originalResult.onHandle()
                }
              },
            }
          }
          WrappedAction.action = action.action
          WrappedAction.displayName = 'WrappedPublishAction'
          return WrappedAction
        })
      },
    },
  },

  {
    name: 'automation',
    title: 'Automation',
    projectId: 'mcpko9lw',
    dataset: 'automation',
    icon: EarthAmericasIcon,
    basePath: '/automation',
    plugins: [
      seofields(),
      structureTool({
        structure: (S) =>
          S.list()
            .title('Automation')
            .items([
              // 📂 Telegram Automation
              S.listItem()
                .title('Telegram Automation')
                .child(
                  S.list()
                    .title('Telegram Automation')
                    .items([
                      S.documentTypeListItem('subscriber').title('Subscribers'),

                      // 📂 Campaigns (Grouped)
                      S.listItem()
                        .title('Campaigns')
                        .child(
                          S.list()
                            .title('Campaigns')
                            .items([
                              S.listItem()
                                .title('All Campaigns')
                                .child(S.documentTypeList('campaign').title('All Campaigns')),
                              S.divider(),
                              // Filtered Lists by Target Audience
                              S.listItem()
                                .title('Web Design')
                                .child(
                                  S.documentList()
                                    .title('Web Design Campaigns')
                                    .filter('_type == "campaign" && service == "web-design"')
                                ),
                              S.listItem()
                                .title('Web Redesign')
                                .child(
                                  S.documentList()
                                    .title('Web Redesign Campaigns')
                                    .filter('_type == "campaign" && service == "web-redesign"')
                                ),
                              S.listItem()
                                .title('SEO')
                                .child(
                                  S.documentList()
                                    .title('SEO Campaigns')
                                    .filter('_type == "campaign" && service == "seo"')
                                ),
                              S.listItem()
                                .title('Facebook Ads')
                                .child(
                                  S.documentList()
                                    .title('Facebook Ads Campaigns')
                                    .filter('_type == "campaign" && service == "facebook-ads"')
                                ),
                              S.listItem()
                                .title('TikTok Ads')
                                .child(
                                  S.documentList()
                                    .title('TikTok Ads Campaigns')
                                    .filter('_type == "campaign" && service == "tiktok-ads"')
                                ),
                              S.listItem()
                                .title('Others (No Specific Audience)')
                                .child(
                                  S.documentList()
                                    .title('General Campaigns')
                                    .filter('_type == "campaign" && !defined(service)')
                                ),
                            ])
                        ),

                      S.documentTypeListItem('interaction').title('Interactions'),
                    ])
                ),

              S.divider(),

              // 📂 Proposal Automation
              S.listItem()
                .title('Proposal Automation')
                .child(
                  S.list()
                    .title('Proposal Automation')
                    .items([
                      S.documentTypeListItem('proposal').title('Proposals'),
                      S.documentTypeListItem('proposalTemplate').title('Proposal Templates'),
                      S.documentTypeListItem('contractTemplate').title('Contract Templates'),
                      S.divider(),
                      S.documentTypeListItem('teamMember').title('Team Members'),
                      S.documentTypeListItem('salesUser').title('Sales Users'),
                    ])
                ),
            ]),
      }),

    ],
    schema: {
      types: schemaTypes as any,
    },
    theme: aligooTheme,
    studio: {
      components: {
        navbar: CustomNavbar,
      },
    },
  },
])