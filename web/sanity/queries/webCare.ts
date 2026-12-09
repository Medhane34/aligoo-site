/**
 * Web Care page content, stored as one document with an `en` and an `am` block.
 * Any field left empty in Sanity falls back to web/content/webCare.ts.
 */
export const WEB_CARE_PAGE_QUERY = `
  *[_type == "webCarePage"][0]{
    en,
    am
  }
`;
