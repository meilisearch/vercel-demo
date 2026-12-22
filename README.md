<p align="center">
  <a href="https://www.meilisearch.com/" target="_blank">
    <img src="https://raw.githubusercontent.com/meilisearch/meilisearch/main/assets/logo.svg" alt="Meilisearch" width="200" height="200" />
  </a>
</p>

<h1 align="center">Meilisearch + Vercel demo</h1>

<h4 align="center">
  <a href="https://www.meilisearch.com/?utm_campaign=vercel-demo&utm_source=github">Website</a> |
  <a href="https://www.meilisearch.com/cloud?utm_campaign=vercel-demo&utm_source=github">Meilisearch Cloud</a> |
  <a href="https://blog.meilisearch.com/?utm_campaign=vercel-demo&utm_source=github">Blog</a> |
  <a href="https://www.meilisearch.com/docs/?utm_campaign=vercel-demo&utm_source=github">Documentation</a> |
  <a href="https://discord.meilisearch.com/?utm_campaign=vercel-demo&utm_source=github">Discord</a>
</h4>

<p align="center">
  <a href="https://github.com/meilisearch/vercel-demo/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-informational" alt="License"></a>
</p>
<br/>

A ready-to-deploy copy of the "Where to Watch" demo: a website that lets you know where to watch a movie, built on [Next.js](https://nextjs.org/) and [Meilisearch](https://www.meilisearch.com). Deploy it to your own [Vercel](https://vercel.com/) account in one click with the [Meilisearch Cloud integration for Vercel](https://vercel.com/marketplace/meilisearch-cloud). It comes with 1000 sample movies in English, Japanese, and Thai.

<p align="center">
  <a href="https://where2watch.meilisearch.com/" target="_blank">
    <img src="https://github.com/meilisearch/meilisearch/blob/2dfbb6813ab60b16a97e2fed234bb2dd789a1a25/assets/demo-dark.gif" alt="A dark colored application to find where to watch a movie">
  </a>
</p>

## Deployment

1. Click the 'Deploy' button below and follow the instructions. At the "Add Integrations" step, click **Add** next to Meilisearch Cloud, not **Skip**. Vercel opens Meilisearch Cloud in a new window: select or create a Meilisearch Cloud project there
2. The first deployment can fail because the integration has not added the Meilisearch credentials to Vercel yet. In your Vercel project settings, check that the `MEILISEARCH_URL`, `MEILISEARCH_SEARCH_KEY`, and `MEILISEARCH_ADMIN_KEY` environment variables exist
3. Once the variables exist, **redeploy** the project from the Vercel dashboard so it can use them
4. Open the deployed application and click **Add documents** to add the sample movies to your Meilisearch project

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmeilisearch%2Fvercel-demo&project-name=meilisearch-starter-demo&repository-name=meilisearch-starter-demo&integration-ids=oac_VnRV92Cy6BoP96QY6Rkc5898&skippable-integrations=1)

## Live demo

[https://where2watch.meilisearch.com/](https://where2watch.meilisearch.com/?utm_campaign=vercel-demo&utm_source=github)

The live demo runs a more recent version of this application, with features such as hybrid search. Its source code is in [meilisearch/demo-movies](https://github.com/meilisearch/demo-movies).

## Vercel + Meilisearch Integration

https://vercel.com/marketplace/meilisearch-cloud

Read the [integration guide](https://www.meilisearch.com/docs/getting_started/integrations/vercel?utm_campaign=vercel-demo&utm_source=github) to learn more.

## Local development

This demo needs Node.js 24 and a running Meilisearch instance.

```bash
cp .env.example .env # then set your Meilisearch URL and API keys
yarn install
yarn setup # adds the sample movies to Meilisearch
yarn dev
```

## Tech Stack

- [Meilisearch](https://www.meilisearch.com/?utm_campaign=vercel-demo&utm_source=github)
- [Next.js](https://nextjs.org/)
- [Styled Components](https://styled-components.com/)
- [Vercel](https://vercel.com/)
