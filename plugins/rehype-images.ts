import fs from 'node:fs'
import path from 'node:path'
import type { Element, Root } from 'hast'
import { imageSize } from 'image-size'
import { SKIP, visit } from 'unist-util-visit'

const RASTER = /\.(png|jpe?g|webp)$/i
const MAX_WIDTH = 1400

const isLoneImage = (node: Element) =>
  node.tagName === 'p' &&
  node.children.some((child) => child.type === 'element' && child.tagName === 'img') &&
  node.children.every(
    (child) =>
      (child.type === 'element' && child.tagName === 'img') ||
      (child.type === 'text' && !child.value.trim()),
  )

/**
 * Co-located raster images get intrinsic width and height (no layout shift) and a
 * vite-imagetools query that re-encodes them as WebP, capped at MAX_WIDTH.
 * Paragraphs that hold only an image are unwrapped so a captioned <figure> is valid HTML.
 * Runs before rehype-mdx-import-media, which turns the src into an import.
 */
export function rehypeImages() {
  return (tree: Root, file: { dirname?: string }) => {
    visit(tree, 'element', (node, index, parent) => {
      if (parent && index !== undefined && isLoneImage(node)) {
        parent.children.splice(index, 1, ...node.children)
        return [SKIP, index]
      }
      const src = node.tagName === 'img' ? node.properties.src : undefined
      if (typeof src !== 'string' || !src.startsWith('./') || !RASTER.test(src) || !file.dirname)
        return
      const target = path.resolve(file.dirname, src)
      if (!fs.existsSync(target)) return
      const size = imageSize(fs.readFileSync(target))
      const width = Math.min(size.width, MAX_WIDTH)
      node.properties.width = width
      node.properties.height = Math.round((size.height * width) / size.width)
      node.properties.src = `${src}?w=${width}&format=webp`
    })
  }
}
