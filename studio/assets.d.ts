// Image imports (e.g. components/logo-icon.png) resolve to a URL in the Studio build.
declare module '*.png' {
  const src: string
  export default src
}
