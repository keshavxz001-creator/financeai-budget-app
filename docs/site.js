const repo = "keshavxz001-creator/financeai-budget-app";
const releaseTag = "v1.0.0";

async function loadPublicStats() {
  const downloadEl = document.querySelector("#download-count");
  const starEl = document.querySelector("#star-count");
  const statDownloadEl = document.querySelector("#stat-downloads");
  const statStarsEl = document.querySelector("#stat-stars");
  const statForksEl = document.querySelector("#stat-forks");

  try {
    const [release, repository] = await Promise.all([
      fetch(`https://api.github.com/repos/${repo}/releases/tags/${releaseTag}`).then((r) => r.json()),
      fetch(`https://api.github.com/repos/${repo}`).then((r) => r.json()),
    ]);

    const downloads = Array.isArray(release.assets)
      ? release.assets.reduce((total, asset) => total + (asset.download_count || 0), 0)
      : 0;

    if (downloadEl) downloadEl.textContent = downloads.toLocaleString();
    if (starEl) starEl.textContent = (repository.stargazers_count || 0).toLocaleString();
    if (statDownloadEl) statDownloadEl.textContent = downloads.toLocaleString();
    if (statStarsEl) statStarsEl.textContent = (repository.stargazers_count || 0).toLocaleString();
    if (statForksEl) statForksEl.textContent = (repository.forks_count || 0).toLocaleString();
  } catch {
    if (downloadEl) downloadEl.textContent = "2+";
    if (starEl) starEl.textContent = "0";
  }
}

loadPublicStats();
