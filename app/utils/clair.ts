// Facts about Clair that the pages link to.
const repo = "https://github.com/clairbrowser/clair";

export const clair = {
  repo,
  // The latest release's page. The download button swaps this for the disk
  // image itself when it is clicked: see DownloadButton.vue.
  download: `${repo}/releases/latest`,
  latestRelease: "https://api.github.com/repos/clairbrowser/clair/releases/latest",
  specs: `${repo}/tree/main/openspec/specs`,
  adrs: `${repo}/tree/main/docs/adr`,
  securityPolicy: `${repo}/security/policy`,
  securityAdvisory: `${repo}/security/advisories/new`,
  feedbackEmail: "feedback@clairbrowser.com",
  cabbit: "https://en.wikipedia.org/wiki/Cabbit",
  // The Chromium that Clair is built on.
  ungoogledChromium: "https://github.com/ungoogled-software/ungoogled-chromium",
} as const;
