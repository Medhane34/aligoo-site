import { StructureBuilder } from 'sanity/structure'
import React, { lazy, Suspense } from 'react'

const SEOPane = lazy(() => import('sanity-plugin-seo-pane').then(m => ({ default: m.SEOPane })))

const LazySEOPane = (props: any) =>
  React.createElement(
    Suspense,
    { fallback: React.createElement('div', null, 'Loading SEO pane...') },
    React.createElement(SEOPane, props)
  )

import { pages } from './pages'
import { services } from './ services'
import { shared } from './shared'
import FeedbackDashboard from '../components/FeedbackDashboard'

export default (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      // ⚙️ Global Site Settings
      S.listItem()
        .title('Site Settings (SEO & Business)')
        .id('global-config')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
        ),
      S.divider(),

      pages(S),

      // Web Care page — one document, English and Amharic blocks
      S.listItem()
        .title('Web Care Page')
        .id('web-care-page')
        .child(
          S.document()
            .schemaType('webCarePage')
            .documentId('webCarePage')
            .title('Web Care Page')
        ),

      S.listItem()
        .title('Strategy Session Page')
        .id('strategy-session-page')
        .child(
          S.document()
            .schemaType('strategySession')
            .documentId('strategySession')
            .title('Strategy Session Page')
        ),

      shared(S),
      S.divider(),

      // Updated Post item with SEO View
      S.listItem()
        .title('Posts')
        .schemaType('post')
        .child(
          S.documentTypeList('post')
            .title('All Posts')
            .child((documentId) =>
              S.document()
                .documentId(documentId)
                .schemaType('post')
                .views([
                  S.view.form(), // Standard editing form
                  S.view
                    .component(LazySEOPane)
                    .options({
                      // 1. Point to your keywords field in post.ts
                      keywords: `seo.keywords`,
                      // 2. Map to your Next.js route
                      url: (doc: any) => `https://aligoo-digital.agency/en/blog/${doc.slug?.current || ''}`,
                    })
                    .title('SEO Analysis'),
                ])
            )
        ),

      S.documentTypeListItem('caseStudy').title('Case Studies'),
      S.documentTypeListItem('category').title('Categories'),
      S.divider(),

      // Reader feedback — dashboard first, raw records second (written by the site, read-only for the team)
      S.listItem()
        .title('Article Feedback')
        .child(
          S.list()
            .title('Article Feedback')
            .items([
              S.listItem()
                .title('Dashboard')
                .id('feedback-dashboard')
                .child(S.component(FeedbackDashboard).title('Article Feedback Dashboard')),
              S.documentTypeListItem('feedbackVote').title('All Votes'),
            ])
        ),
    ])