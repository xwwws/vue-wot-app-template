/// <reference types="vite/client" />

declare module "*.vue" {
  import { type DefineComponent } from "vue";
  // eslint-disable-next-line @typescript-eslint/ban-types
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// declare module '*.png' {
//   const src: string;
//   export default src;
// }
// declare module '*.gif' {
//   const src: string;
//   export default src;
// }

// declare module '*.jpg' {
//   const src: string;
//   export default src;
// }

// declare module '*.jpeg' {
//   const src: string;
//   export default src;
// }

// declare module '*.bmp' {
//   const src: string;
//   export default src;
// }
