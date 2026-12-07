// Load public repositories from the GitHub REST API and render them as cards.
// Public API docs: https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user
const USER = "lucky25muse";
const statusEl = document.getElementById("repo-status");
const listEl = document.getElementById("repo-list");

async function loadRepos() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${USER}/repos?sort=updated&per_page=12&type=owner`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
    const repos = (await res.json()).filter((r) => !r.fork);
    if (repos.length === 0) {
      statusEl.textContent = "No public repositories yet.";
      return;
    }
    statusEl.textContent = `${repos.length} most recently updated public repositories:`;
    for (const repo of repos) {
      const li = document.createElement("li");
      li.className = "repo-card";
      const lang = repo.language ? ` · ${repo.language}` : "";
      const stars = repo.stargazers_count ? ` · ★ ${repo.stargazers_count}` : "";
      li.innerHTML = `
        <a href="${repo.html_url}">${repo.name}</a>
        <p>${repo.description ?? "No description yet."}</p>
        <span class="repo-meta">Updated ${new Date(repo.updated_at).toLocaleDateString()}${lang}${stars}</span>`;
      listEl.appendChild(li);
    }
  } catch (err) {
    statusEl.textContent = `Could not load repositories (${err.message}). See them on GitHub instead.`;
  }
}

loadRepos();
