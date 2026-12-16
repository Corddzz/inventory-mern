/**
 * React Router framework mode configuration.
 * @type {import("@react-router/dev/config").Config}
 */
export default {
  // SPA mode: the app is prerendered into build/client/index.html at build
  // time and hydrated in the browser. Auth and data live in localStorage and
  // client loaders, so no runtime server rendering is needed.
  ssr: false,
};
