import fs from 'node:fs';
import path from 'node:path';

const LOGIN = process.env.GITHUB_ACTOR || 'SamarthToge';
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
if (!TOKEN) {
  throw new Error('Missing GITHUB_TOKEN or GH_TOKEN');
}

const query = `
query($login: String!) {
  user(login: $login) {
    repositories(first: 50, ownerAffiliations: OWNER, isFork: false) {
      totalCount
      nodes {
        stargazerCount
      }
    }
    contributionsCollection {
      totalCommitContributions
      totalPullRequestContributions
      totalIssueContributions
      restrictedContributionsCount
      contributionCalendar { totalContributions }
    }
  }
}`;

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${TOKEN}`,
    'Content-Type': 'application/json',
    'User-Agent': 'SamarthToge-Profile-Stats',
  },
  body: JSON.stringify({ query, variables: { login: LOGIN } }),
});

if (!res.ok) {
  throw new Error(`GitHub GraphQL error: ${res.status} ${await res.text()}`);
}

const json = await res.json();
if (json.errors) {
  throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
}

const user = json.data.user;
const repos = user.repositories.nodes;
const contrib = user.contributionsCollection;

const totalRepos = user.repositories.totalCount;
const totalStars = repos.reduce((sum, r) => sum + (r.stargazerCount || 0), 0);
const totalContributions = contrib.contributionCalendar.totalContributions;
const publicCommits = contrib.totalCommitContributions;
const privateContribs = contrib.restrictedContributionsCount;
const totalPRs = contrib.totalPullRequestContributions;
const totalIssues = contrib.totalIssueContributions;

const breakdown = [
  { label: 'Public Commits', count: publicCommits, color: '#58a6ff' },
  { label: 'Private Contributions', count: privateContribs, color: '#3fb950' },
  { label: 'Pull Requests', count: totalPRs, color: '#a371f7' },
  { label: 'Issues Opened', count: totalIssues, color: '#f78166' },
];
const denom = breakdown.reduce((s, b) => s + b.count, 0) || 1;

const barWidth = 290;
let cursor = 0;
const barRects = breakdown.map((item) => {
  const w = Math.max(4, Math.round((item.count / denom) * barWidth));
  const x = cursor;
  cursor += w;
  return `<rect x="${x}" y="0" width="${w}" height="10" fill="${item.color}"/>`;
}).join('');

const rowsSvg = breakdown.map((item, idx) => {
  const pct = ((item.count / denom) * 100).toFixed(1);
  const y = 84 + idx * 24;
  return `
    <circle cx="356" cy="${y - 4}" r="5" fill="${item.color}"/>
    <text x="368" y="${y}" fill="#c9d1d9" font-size="12.5" font-family="'Segoe UI', Ubuntu, Sans-Serif">${item.label}</text>
    <text x="646" y="${y}" text-anchor="end" fill="#e6edf3" font-size="12.5" font-weight="600" font-family="'Segoe UI', Ubuntu, Sans-Serif">${item.count} <tspan fill="#8b949e" font-weight="400">(${pct}%)</tspan></text>
  `;
}).join('');

const svg = `<svg width="680" height="178" viewBox="0 0 680 178" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${LOGIN} GitHub Stats">
  <rect x="0.5" y="0.5" width="679" height="177" rx="10" fill="#0d1117" stroke="#30363d"/>
  <text x="24" y="34" fill="#58a6ff" font-size="15.5" font-weight="700" font-family="'Segoe UI', Ubuntu, Sans-Serif">${LOGIN}'s GitHub Activity</text>
  <text x="350" y="34" fill="#58a6ff" font-size="15.5" font-weight="700" font-family="'Segoe UI', Ubuntu, Sans-Serif">1-Year Contribution Breakdown</text>
  <line x1="330" y1="20" x2="330" y2="158" stroke="#21262d" stroke-width="1"/>

  <g font-family="'Segoe UI', Ubuntu, Sans-Serif" font-size="13">
    <text x="24" y="64" fill="#8b949e">Total Contributions (1y):</text>
    <text x="304" y="64" text-anchor="end" fill="#e6edf3" font-weight="700">${totalContributions}</text>

    <text x="24" y="88" fill="#8b949e">Total Stars Earned:</text>
    <text x="304" y="88" text-anchor="end" fill="#e6edf3" font-weight="700">${totalStars}</text>

    <text x="24" y="112" fill="#8b949e">Owned Repositories:</text>
    <text x="304" y="112" text-anchor="end" fill="#e6edf3" font-weight="700">${totalRepos}</text>

    <text x="24" y="136" fill="#8b949e">Pull Requests:</text>
    <text x="304" y="136" text-anchor="end" fill="#e6edf3" font-weight="700">${totalPRs}</text>

    <text x="24" y="160" fill="#8b949e">Issues Opened:</text>
    <text x="304" y="160" text-anchor="end" fill="#e6edf3" font-weight="700">${totalIssues}</text>
  </g>

  <clipPath id="contrib-bar-clip">
    <rect x="0" y="0" width="${barWidth}" height="10" rx="5"/>
  </clipPath>
  <g transform="translate(350, 50)" clip-path="url(#contrib-bar-clip)">
    ${barRects}
  </g>

  ${rowsSvg}
</svg>
`;

const outPath = path.resolve('assets', 'github-stats.svg');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, svg, 'utf8');
console.log(`Wrote ${outPath} (contributions=${totalContributions}, stars=${totalStars}, repos=${totalRepos})`);
