import { defineField, defineType } from 'sanity'

/**
 * Reason keys are duplicated in `web/lib/feedback/reasons.ts`.
 * Keep both lists in sync — the API rejects unknown keys.
 */
export const FEEDBACK_REASON_OPTIONS = [
  { title: 'Missing information / incomplete', value: 'missing-information' },
  { title: 'Outdated or inaccurate', value: 'outdated' },
  { title: 'Hard to follow / poor structure', value: 'hard-to-follow' },
  { title: 'Not relevant to what I needed', value: 'not-relevant' },
  { title: 'Other', value: 'other' },
]

const MAX_FEEDBACK_TEXT = 1000

export const feedbackVote = defineType({
  name: 'feedbackVote',
  title: 'Article Feedback Vote',
  type: 'document',
  description:
    'One record per reader per article. Written by POST /api/feedback/vote — never created by hand. The document _id is derived from the article and a salted visitor hash, so a repeat vote updates this record instead of adding a new one.',
  groups: [
    { name: 'vote', title: 'Vote', default: true },
    { name: 'reason', title: 'Reason' },
    { name: 'record', title: 'Record' },
  ],
  fields: [
    // ----- Vote ---------------------------------------------------------
    defineField({
      name: 'article',
      title: 'Article',
      type: 'reference',
      to: [{ type: 'post' }],
      group: 'vote',
      weak: true,
      options: { disableNew: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'articleSlug',
      title: 'Article slug',
      type: 'string',
      group: 'vote',
      readOnly: true,
      description:
        'Denormalised copy of the post slug. Keeps dashboard queries and exports readable even if the reference is ever broken.',
    }),
    defineField({
      name: 'vote',
      title: 'Vote',
      type: 'string',
      group: 'vote',
      readOnly: true,
      options: {
        layout: 'radio',
        list: [
          { title: 'Yes, helpful', value: 'helpful' },
          { title: 'Not really', value: 'not_helpful' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'firstVote',
      title: 'First vote',
      type: 'string',
      group: 'vote',
      readOnly: true,
      options: {
        layout: 'radio',
        list: [
          { title: 'Yes, helpful', value: 'helpful' },
          { title: 'Not really', value: 'not_helpful' },
        ],
      },
      description: 'What the reader chose the first time. “Change-of-vote rate” is derived from this.',
    }),
    defineField({
      name: 'voteChanges',
      title: 'Vote changes',
      type: 'number',
      group: 'vote',
      readOnly: true,
      initialValue: 0,
      validation: (rule) => rule.integer().min(0),
      description: 'How many times this reader switched their vote. 0 means the first vote stuck.',
    }),

    // ----- Reason (only for “Not really”) -------------------------------
    defineField({
      name: 'reasons',
      title: 'Reasons',
      type: 'array',
      group: 'reason',
      of: [{ type: 'string' }],
      options: { layout: 'grid', list: FEEDBACK_REASON_OPTIONS },
      hidden: ({ parent }) => parent?.vote !== 'not_helpful',
      description: 'Predefined reason keys, multi-select. Empty when the reader abandoned the form.',
    }),
    defineField({
      name: 'feedbackText',
      title: 'Free-text comment',
      type: 'text',
      rows: 4,
      group: 'reason',
      hidden: ({ parent }) => parent?.vote !== 'not_helpful',
      validation: (rule) => rule.max(MAX_FEEDBACK_TEXT).warning(`Keep comments under ${MAX_FEEDBACK_TEXT} characters.`),
    }),
    defineField({
      name: 'feedbackSubmittedAt',
      title: 'Feedback submitted at',
      type: 'datetime',
      group: 'reason',
      readOnly: true,
      description:
        'Set only when the reason form is submitted. “Feedback submission rate” counts these against the not-helpful votes.',
    }),

    // ----- Record -------------------------------------------------------
    defineField({
      name: 'visitorKey',
      title: 'Visitor key',
      type: 'string',
      group: 'record',
      readOnly: true,
      hidden: true,
      description: 'Salted SHA-256 of the visitor cookie. The raw cookie value is never stored.',
    }),
    defineField({
      name: 'locale',
      title: 'Locale',
      type: 'string',
      group: 'record',
      readOnly: true,
      options: {
        layout: 'radio',
        list: [
          { title: 'English', value: 'en' },
          { title: 'Amharic', value: 'am' },
        ],
      },
      description: 'Which language version of the article was being read.',
    }),
    defineField({
      name: 'createdAt',
      title: 'Created at',
      type: 'datetime',
      group: 'record',
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated at',
      type: 'datetime',
      group: 'record',
      readOnly: true,
      description: 'Touched on every vote change and every reason submission.',
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'createdAtDesc',
      by: [{ field: 'createdAt', direction: 'desc' }],
    },
    {
      title: 'Lowest rated first',
      name: 'notHelpfulFirst',
      by: [{ field: 'vote', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      vote: 'vote',
      article: 'article.title',
      slug: 'articleSlug',
      createdAt: 'createdAt',
      reasons: 'reasons',
    },
    prepare({ vote, article, slug, createdAt, reasons }) {
      const voteLabel = vote === 'helpful' ? '👍 Helpful' : '👎 Not really'
      const reasonCount = Array.isArray(reasons) ? reasons.length : 0
      const date = createdAt ? new Date(createdAt).toLocaleDateString() : ''

      return {
        title: `${voteLabel} — ${article || slug || 'Unknown article'}`,
        subtitle: [date, reasonCount ? `${reasonCount} reason${reasonCount === 1 ? '' : 's'}` : null]
          .filter(Boolean)
          .join(' · '),
      }
    },
  },
})
