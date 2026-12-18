export function analyticsPath(pathname: string): string {
  return pathname.replace(/^\/(quiz|results)\/[^/]+$/, '/$1')
}
