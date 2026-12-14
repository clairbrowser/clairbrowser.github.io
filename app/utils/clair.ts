// Facts about Clair that the pages link to.
const repo = "https://github.com/clairbrowser/clair";

export const clair = {
  repo,
  // The latest release's page. The download button swaps this for the disk
  // image itself when it is clicked: see DownloadButton.vue.
  download: `${repo}/releases/latest`,
  latestRelease: "https://api.github.com/repos/clairbrowser/clair/releases/latest",
  specs: `${repo}/tree/main/openspec/specs`,
  adrs: `${repo}/tree/main/docs/adrs/README.md`,
  securityPolicy: `${repo}/security/policy`,
  securityAdvisory: `${repo}/security/advisories/new`,
  feedbackEmail: "feedback@clairbrowser.com",
  cabbit: "https://en.wikipedia.org/wiki/Cabbit",
  ungoogledChromium: "https://github.com/ungoogled-software/ungoogled-chromium",
  ungoogledChromiumDomainFaq:
    "https://ungoogled-software.github.io/ungoogled-chromium-wiki/faq#why-are-there-urls-with-the-qjz9zk-domain-in-them-why-use-domain-substitution",
  getmac: "https://getmac.io",
} as const;
