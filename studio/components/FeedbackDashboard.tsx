import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Badge, Box, Button, Card, Flex, Grid, Heading, Stack, Text } from '@sanity/ui'
import { useClient } from 'sanity'
import { FEEDBACK_REASON_OPTIONS } from '../schemaTypes/feedbackVote'

/**
 * Editor-facing dashboard for reader feedback. Lives in the Studio structure as
 * Content → Article Feedback → Dashboard.
 *
 * It reads the `feedbackVote` collection written by the site — nothing here
 * writes, so the numbers can never be edited by hand. Every figure on this page
 * is defined in `docs/blog-feedback.md` §5; keep the two in sync.
 *
 * One query, one pass: GROQ has no GROUP BY, so the alternative to aggregating
 * here is a count subquery per post (three per post, N posts). This projection
 * pulls only the fields the tables need — never visitor keys or free text — and
 * groups them in a Map. If the collection outgrows a single pane load, replace
 * this with a nightly rollup document rather than re-adding per-post subqueries.
 */

/** Below this many votes a percentage is noise, so rate rankings hide the row. */
const MIN_VOTES_FOR_RATE = 5

const DASHBOARD_QUERY = `{
  "posts": *[_type == "post" && !(_id in path("drafts.**"))]{
    "id": _id,
    "slug": slug.current,
    "title": coalesce(title_en, title, "Untitled")
  },
  "votes": *[_type == "feedbackVote"]{
    "articleId": article._ref,
    "slug": articleSlug,
    "vote": vote,
    "reasons": reasons,
    "submitted": defined(feedbackSubmittedAt),
    "changed": voteChanges > 0,
    "updatedAt": updatedAt
  }
}`

type VoteValue = 'helpful' | 'not_helpful'

interface PostLite {
  id: string
  slug?: string
  title: string
}

interface VoteLite {
  articleId?: string
  slug?: string
  vote?: VoteValue
  reasons?: string[]
  submitted?: boolean
  changed?: boolean
  updatedAt?: string
}

interface DashboardData {
  posts?: PostLite[]
  votes?: VoteLite[]
}

interface Totals {
  votes: number
  helpful: number
  notHelpful: number
  submitted: number
  changed: number
  reasons: Record<string, number>
}

interface ArticleRow {
  id: string
  slug?: string
  title: string
  helpful: number
  notHelpful: number
  submitted: number
  total: number
  lastVoteAt?: string
}

const ROW_COLUMNS = '28px minmax(160px, 1fr) 64px 64px 72px 88px 104px'

const helpfulness = (row: { helpful: number; notHelpful: number }) => {
  const total = row.helpful + row.notHelpful
  return total > 0 ? (row.helpful / total) * 100 : 0
}

const pct = (value: number, total: number | undefined) => {
  if (!total) return '—'
  return `${Math.round((value / total) * 1000) / 10}%`
}

const formatDate = (value?: string) =>
  value ? new Date(value).toLocaleDateString(undefined, { dateStyle: 'medium' }) : '—'

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Card padding={3} radius={2} border>
      <Stack space={2}>
        <Text size={0} muted weight="semibold" style={{ letterSpacing: '0.04em' }}>
          {label.toUpperCase()}
        </Text>
        <Heading size={2}>{value}</Heading>
        {hint ? (
          <Text size={0} muted>
            {hint}
          </Text>
        ) : null}
      </Stack>
    </Card>
  )
}

function TableHeader() {
  return (
    <Box style={{ display: 'grid', gridTemplateColumns: ROW_COLUMNS, gap: 8 }} paddingX={3} paddingY={2}>
      {['#', 'Article', '👍', '👎', 'Rate', 'Reasons', 'Last vote'].map((label) => (
        <Text key={label} size={0} muted weight="semibold">
          {label}
        </Text>
      ))}
    </Box>
  )
}

function TableRow({ row, rank }: { row: ArticleRow; rank: number }) {
  const rate = pct(row.helpful, row.helpful + row.notHelpful)
  const showRate = row.helpful + row.notHelpful >= MIN_VOTES_FOR_RATE

  return (
    <Card
      borderTop
      padding={3}
      style={{ display: 'grid', gridTemplateColumns: ROW_COLUMNS, gap: 8, alignItems: 'center' }}
    >
      <Text size={1} muted>
        {rank}
      </Text>
      <Stack space={1}>
        {row.slug ? (
          <a
            href={`https://aligoo-digital.agency/en/blog/${row.slug}`}
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: 13, fontWeight: 500, textDecoration: 'none', color: 'inherit' }}
          >
            {row.title}
          </a>
        ) : (
          <Text size={1} weight="medium">
            {row.title}
          </Text>
        )}
        <Text size={0} muted>
          {row.total} vote{row.total === 1 ? '' : 's'}
        </Text>
      </Stack>
      <Text size={1}>{row.helpful}</Text>
      <Text size={1}>{row.notHelpful}</Text>
      <Text size={1} muted={!showRate}>
        {showRate ? rate : '—'}
      </Text>
      <Text size={1} muted>
        {row.submitted}
      </Text>
      <Text size={0} muted>
        {formatDate(row.lastVoteAt)}
      </Text>
    </Card>
  )
}

export default function FeedbackDashboard() {
  const client = useClient({ apiVersion: '2025-01-01' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [posts, setPosts] = useState<PostLite[]>([])
  const [votes, setVotes] = useState<VoteLite[]>([])

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await client.fetch<DashboardData>(DASHBOARD_QUERY)
      setPosts(Array.isArray(data?.posts) ? data.posts : [])
      setVotes(Array.isArray(data?.votes) ? data.votes : [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load feedback')
    } finally {
      setLoading(false)
    }
  }, [client])

  useEffect(() => {
    void load()
  }, [load])

  const totals = useMemo<Totals>(() => {
    const reasons: Record<string, number> = {}
    let helpful = 0
    let notHelpful = 0
    let submitted = 0
    let changed = 0

    votes.forEach((vote) => {
      if (vote.vote === 'helpful') helpful += 1
      else if (vote.vote === 'not_helpful') notHelpful += 1
      if (vote.submitted) submitted += 1
      if (vote.changed) changed += 1
      ;(vote.reasons ?? []).forEach((reason) => {
        reasons[reason] = (reasons[reason] ?? 0) + 1
      })
    })

    return { votes: votes.length, helpful, notHelpful, submitted, changed, reasons }
  }, [votes])

  const voted = useMemo<ArticleRow[]>(() => {
    const byArticle = new Map<string, ArticleRow>()

    posts.forEach((post) => {
      byArticle.set(post.id, {
        id: post.id,
        slug: post.slug,
        title: post.title,
        helpful: 0,
        notHelpful: 0,
        submitted: 0,
        total: 0,
      })
    })

    votes.forEach((vote) => {
      if (!vote.articleId) return

      let row = byArticle.get(vote.articleId)

      if (!row) {
        row = {
          id: vote.articleId,
          slug: vote.slug,
          title: vote.slug ? `${vote.slug} (article missing)` : 'Unknown article',
          helpful: 0,
          notHelpful: 0,
          submitted: 0,
          total: 0,
        }
        byArticle.set(vote.articleId, row)
      }

      row.total += 1
      if (vote.vote === 'helpful') row.helpful += 1
      else if (vote.vote === 'not_helpful') row.notHelpful += 1
      if (vote.submitted) row.submitted += 1
      if (vote.updatedAt && (!row.lastVoteAt || vote.updatedAt > row.lastVoteAt)) {
        row.lastVoteAt = vote.updatedAt
      }
    })

    return Array.from(byArticle.values())
      .filter((row) => row.total > 0)
      .sort((a, b) => b.total - a.total)
  }, [posts, votes])

  const topArticles = voted.slice(0, 10)
  const weakestArticles = voted
    .filter((row) => row.helpful + row.notHelpful >= MIN_VOTES_FOR_RATE)
    .sort((a, b) => helpfulness(a) - helpfulness(b))
    .slice(0, 5)

  const reasonRows = FEEDBACK_REASON_OPTIONS.map((option) => ({
    key: option.value,
    title: option.title,
    count: totals.reasons[option.value] ?? 0,
  })).sort((a, b) => b.count - a.count)

  const maxReasonCount = Math.max(1, ...reasonRows.map((row) => row.count))

  return (
    <Card padding={4} style={{ height: '100%', overflow: 'auto' }}>
      <Stack space={5} style={{ maxWidth: 1080, margin: '0 auto' }}>
        <Flex align="center" justify="space-between" gap={3} wrap="wrap">
          <Stack space={2}>
            <Heading size={3}>Article feedback</Heading>
            <Text size={1} muted>
              Every vote written by the site. Percentages hide articles under {MIN_VOTES_FOR_RATE} votes, so the
              ranking is not driven by a single reader.
            </Text>
          </Stack>
          <Button
            text={loading ? 'Loading…' : 'Refresh'}
            disabled={loading}
            onClick={() => void load()}
            mode="ghost"
          />
        </Flex>

        {error ? (
          <Card padding={3} radius={2} tone="critical" border>
            <Text size={1}>{error}</Text>
          </Card>
        ) : null}

        <Grid columns={[1, 2, 4]} gap={3}>
          <Stat label="Total votes" value={String(totals.votes)} hint="One per reader per article" />
          <Stat
            label="Helpfulness rate"
            value={pct(totals.helpful, totals.helpful + totals.notHelpful)}
            hint={`${totals.helpful} helpful · ${totals.notHelpful} not helpful`}
          />
          <Stat
            label="Feedback submitted"
            value={pct(totals.submitted, totals.notHelpful)}
            hint="Share of unhappy readers who explained why"
          />
          <Stat
            label="Changed their vote"
            value={pct(totals.changed, totals.votes)}
            hint="High means the buttons are ambiguous"
          />
        </Grid>

        <Stack space={3}>
          <Flex align="baseline" justify="space-between" gap={3} wrap="wrap">
            <Heading size={2}>Top articles by votes</Heading>
            <Text size={0} muted>
              Most-read articles, best signal for a content refresh
            </Text>
          </Flex>
          <Card border radius={2}>
            {topArticles.length === 0 ? (
              <Box padding={4}>
                <Text size={1} muted>
                  {loading
                    ? 'Loading votes…'
                    : 'No votes yet. Once the reader block is live on the blog, every vote lands here as its own document.'}
                </Text>
              </Box>
            ) : (
              <>
                <TableHeader />
                {topArticles.map((row, index) => (
                  <TableRow key={row.id} row={row} rank={index + 1} />
                ))}
              </>
            )}
          </Card>
        </Stack>

        <Stack space={3}>
          <Flex align="baseline" justify="space-between" gap={3} wrap="wrap">
            <Heading size={2}>Weakest articles</Heading>
            <Text size={0} muted>
              Lowest helpfulness rate, {MIN_VOTES_FOR_RATE}+ votes — the rewrite shortlist
            </Text>
          </Flex>
          <Card border radius={2}>
            {weakestArticles.length === 0 ? (
              <Box padding={4}>
                <Text size={1} muted>
                  Not enough votes yet to rank articles. A rate built on two votes is not a rate.
                </Text>
              </Box>
            ) : (
              <>
                <TableHeader />
                {weakestArticles.map((row, index) => (
                  <TableRow key={row.id} row={row} rank={index + 1} />
                ))}
              </>
            )}
          </Card>
        </Stack>

        <Stack space={3}>
          <Stack space={2}>
            <Heading size={2}>Why readers said “not really”</Heading>
            <Text size={0} muted>
              Multi-select, so shares sum to more than 100%. Label it “share of unhappy readers who picked this”.
            </Text>
          </Stack>
          <Card border radius={2} padding={3}>
            <Stack space={3}>
              {reasonRows.map((row) => (
                <Stack key={row.key} space={2}>
                  <Flex justify="space-between" gap={3}>
                    <Text size={1}>{row.title}</Text>
                    <Badge tone={row.count > 0 ? 'primary' : 'default'} mode="outline">
                      {row.count}
                    </Badge>
                  </Flex>
                  <Box
                    style={{
                      height: 6,
                      borderRadius: 3,
                      background: 'var(--card-border-color)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${(row.count / maxReasonCount) * 100}%`,
                        height: '100%',
                        background: 'var(--card-focus-ring-color, #E63939)',
                      }}
                    />
                  </Box>
                </Stack>
              ))}
              <Text size={0} muted>
                {totals.notHelpful} not-helpful vote{totals.notHelpful === 1 ? '' : 's'} ·{' '}
                {totals.submitted} with a submitted reason
              </Text>
            </Stack>
          </Card>
        </Stack>
      </Stack>
    </Card>
  )
}
