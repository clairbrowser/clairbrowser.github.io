// The release the site offers. Update this file when a new version of Clair
// ships: every version number, size and download link on the page reads it.
const repo = "https://github.com/clairbrowser/clair";

export const release = {
  version: "0.2.0",
  date: "2026-11-23",
  size: "174 MB",
  downloadUrl: `${repo}/releases/download/v0.2.0/Clair-0.2.0-arm64.dmg`,
};

export const links = {
  repo,
  changelog: `${repo}/blob/main/CHANGELOG.md`,
  updates: `${repo}/blob/main/docs/updates.md`,
  unreleased: `${repo}/tree/main/.changes/unreleased`,
  credits: `${repo}/blob/main/CREDITS.md`,
  specs: `${repo}/tree/main/openspec/specs`,
  quality: `${repo}/actions/workflows/quality.yml`,
  ungoogledChromium: "https://github.com/ungoogled-software/ungoogled-chromium",
};
