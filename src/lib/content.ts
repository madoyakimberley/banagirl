import fs from "fs/promises";
import path from "path";

const LOCAL_PATH = path.join(process.cwd(), "content.json");
const {
  GITHUB_TOKEN,
  GITHUB_OWNER,
  GITHUB_REPO,
  GITHUB_BRANCH = "main",
} = process.env;

const API_URL = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/content.json`;

export async function getContent() {
  if (!GITHUB_TOKEN || !GITHUB_OWNER || !GITHUB_REPO) {
    return JSON.parse(await fs.readFile(LOCAL_PATH, "utf8"));
  }

  const res = await fetch(`${API_URL}?ref=${GITHUB_BRANCH}`, {
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
    },
    cache: "no-store",
  });

  if (!res.ok) throw new Error(`GitHub fetch failed: ${res.status}`);

  const data = await res.json();
  const decoded = Buffer.from(data.content, "base64").toString("utf8");
  return JSON.parse(decoded);
}

export async function saveContent(obj: unknown) {
  if (!GITHUB_TOKEN || !GITHUB_OWNER || !GITHUB_REPO) {
    await fs.writeFile(LOCAL_PATH, JSON.stringify(obj, null, 2), "utf8");
    return;
  }

  const getRes = await fetch(`${API_URL}?ref=${GITHUB_BRANCH}`, {
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
    },
    cache: "no-store",
  });

  if (!getRes.ok) throw new Error("Could not fetch file SHA from GitHub");
  const { sha } = await getRes.json();

  const encoded = Buffer.from(JSON.stringify(obj, null, 2)).toString("base64");

  const putRes = await fetch(API_URL, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: "chore: update site content via BanaGirl Control Center",
      content: encoded,
      sha,
      branch: GITHUB_BRANCH,
    }),
  });

  if (!putRes.ok) {
    const err = await putRes.text();
    throw new Error(`GitHub commit failed: ${err}`);
  }
}
