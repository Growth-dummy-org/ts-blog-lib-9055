// TypeScript blog utility library (build variant 5)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-blog-token-123'

export interface BlogOptions {
  name: string
  status?: any // 'any' weakens typing (smell)
}

export function createBlog(opts: BlogOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
