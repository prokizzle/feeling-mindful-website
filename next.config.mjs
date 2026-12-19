import rehypeShiki from '@leafac/rehype-shiki'
import nextMDX from '@next/mdx'
import { Parser } from 'acorn'
import jsx from 'acorn-jsx'
import escapeStringRegexp from 'escape-string-regexp'
import * as path from 'path'
import { recmaImportImages } from 'recma-import-images'
import remarkGfm from 'remark-gfm'
import { remarkRehypeWrap } from 'remark-rehype-wrap'
import rehypeUnwrapImages from 'rehype-unwrap-images'
import shiki from 'shiki'
import { unifiedConditional } from 'unified-conditional'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  // The /ingest analytics relay lives in src/middleware.ts, not here: an
  // external rewrite would forward every request header, cookies included.
  // PostHog's API paths end in a slash (/e/, /flags/), and a redirect would
  // drop the request body, so the trailing-slash redirect is off.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      // Restores the trailing-slash redirect that skipTrailingSlashRedirect
      // turns off, for every path except the analytics proxy.
      {
        source: '/:path((?!ingest(?:/|$)).+)/',
        destination: '/:path',
        permanent: true,
      },
      // The app and service pages closed with the apps. Each app's privacy,
      // terms and health-data pages stay live: former users still need them.
      ...[
        '/apps',
        '/apps/good-parts',
        '/apps/simple-rituals',
        '/apps/cardioengine',
        '/apps/becoming-one',
        '/apps/cutengine',
      ].map((source) => ({ source, destination: '/', permanent: false })),
      {
        source: '/services/:path*',
        destination: '/',
        permanent: false,
      },
      {
        source: '/contact',
        destination: '/support',
        permanent: false,
      },
      {
        source: '/the-collective',
        destination: '/',
        permanent: false,
      },
    ]
  },
}

function remarkMDXLayout(source, metaName) {
  let parser = Parser.extend(jsx())
  let parseOptions = { ecmaVersion: 'latest', sourceType: 'module' }

  return (tree) => {
    let imp = `import _Layout from '${source}'`
    let exp = `export default function Layout(props) {
      return <_Layout {...props} ${metaName}={${metaName}} />
    }`

    tree.children.push(
      {
        type: 'mdxjsEsm',
        value: imp,
        data: { estree: parser.parse(imp, parseOptions) },
      },
      {
        type: 'mdxjsEsm',
        value: exp,
        data: { estree: parser.parse(exp, parseOptions) },
      },
    )
  }
}

export default async function config() {
  let highlighter = await shiki.getHighlighter({
    theme: 'css-variables',
  })

  let withMDX = nextMDX({
    extension: /\.mdx$/,
    options: {
      recmaPlugins: [recmaImportImages],
      rehypePlugins: [
        [rehypeShiki, { highlighter }],
        rehypeUnwrapImages,
        [
          remarkRehypeWrap,
          {
            node: { type: 'mdxJsxFlowElement', name: 'Typography' },
            start: ':root > :not(mdxJsxFlowElement)',
            end: ':root > mdxJsxFlowElement',
          },
        ],
      ],
      remarkPlugins: [
        remarkGfm,
        [
          unifiedConditional,
          [
            new RegExp(`^${escapeStringRegexp(path.resolve('src/app/blog'))}`),
            [[remarkMDXLayout, '@/app/blog/wrapper', 'article']],
          ],
          [
            new RegExp(`^${escapeStringRegexp(path.resolve('src/app/work'))}`),
            [[remarkMDXLayout, '@/app/work/wrapper', 'caseStudy']],
          ],
        ],
      ],
    },
  })

  return withMDX(nextConfig)
}
