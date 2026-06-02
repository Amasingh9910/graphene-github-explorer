const express = require('express');
const cache = require('../cache');

const router = express.Router();
const GITHUB_API = 'https://api.github.com';

function githubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'github-explorer-app',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchGitHub(url) {
  const res = await fetch(url, { headers: githubHeaders() });

  if (res.status === 404) {
    const err = new Error('GitHub user not found');
    err.status = 404;
    throw err;
  }
  if (res.status === 403 || res.status === 429) {
    const err = new Error('GitHub API rate limit exceeded. Please wait a moment and try again.');
    err.status = 429;
    throw err;
  }
  if (!res.ok) {
    const err = new Error(`GitHub API error: ${res.status} ${res.statusText}`);
    err.status = res.status;
    throw err;
  }

  return res.json();
}

router.get('/user/:username', async (req, res, next) => {
  const { username } = req.params;
  const cacheKey = `user:${username.toLowerCase()}`;

  const cached = cache.get(cacheKey);
  if (cached) {
    return res.json({ ...cached, fromCache: true });
  }

  try {
    const data = await fetchGitHub(`${GITHUB_API}/users/${username}`);
    cache.set(cacheKey, data);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

router.get('/user/:username/repos', async (req, res, next) => {
  const { username } = req.params;
  const { page = 1, sort = 'updated' } = req.query;
  const per_page = 30;
  const cacheKey = `repos:${username.toLowerCase()}:p${page}:s${sort}`;

  const cached = cache.get(cacheKey);
  if (cached) {
    return res.json({ ...cached, fromCache: true });
  }

  try {
    const repos = await fetchGitHub(
      `${GITHUB_API}/users/${username}/repos?page=${page}&per_page=${per_page}&sort=${sort}&type=public`
    );
    const payload = {
      repos,
      page: Number(page),
      hasMore: repos.length === per_page,
    };
    cache.set(cacheKey, payload);
    res.json(payload);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
