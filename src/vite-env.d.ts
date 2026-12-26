/// <reference types="vite/client" />

declare module 'virtual:works' {
  const works: import('./types').Project[];
  export default works;
}
