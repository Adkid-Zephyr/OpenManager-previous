import { mkdir, readFile, writeFile } from 'fs/promises';
import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';

export const PORT = Number(process.env.PORT || 3456);
export const HOST = process.env.HOST || '127.0.0.1';
export const HOME_DIR = process.env.HOME || homedir();
export const OPENCLAW_HOME = process.env.OPENCLAW_HOME || join(HOME_DIR, '.openclaw');
export const OPENCLAW_CONFIG_PATH = join(OPENCLAW_HOME, 'openclaw.json');

function normalizePath(path) {
  return String(path || '').trim().replace(/\/+$/, '');
}

function readOpenClawConfigSync() {
  if (!existsSync(OPENCLAW_CONFIG_PATH)) {
    return {};
  }

  try {
    return JSON.parse(readFileSync(OPENCLAW_CONFIG_PATH, 'utf-8'));
  } catch {
    return {};
  }
}

function listConfiguredAgents(config) {
  return Array.isArray(config?.agents?.list) ? config.agents.list : [];
}

function resolveConfiguredAgent(agentId, agents) {
  if (!agentId) return null;
  return agents.find((agent) => agent?.id === agentId) || null;
}

function resolveWorkspaceAgent(workspaceDir, agents) {
  const normalizedWorkspace = normalizePath(workspaceDir);
  if (!normalizedWorkspace) return null;

  return (
    agents.find((agent) => normalizePath(agent?.workspace) === normalizedWorkspace) ||
    null
  );
}

const OPENCLAW_CONFIG = readOpenClawConfigSync();
const CONFIGURED_AGENTS = listConfiguredAgents(OPENCLAW_CONFIG);
const REQUESTED_AGENT_ID =
  String(process.env.OPENMANAGER_DEFAULT_AGENT_ID || process.env.OPENCLAW_AGENT_ID || '').trim() ||
  null;
const EXPLICIT_WORKSPACE_DIR =
  String(process.env.OPENMANAGER_WORKSPACE_DIR || process.env.OPENCLAW_WORKSPACE_DIR || '').trim() ||
  null;
const REQUESTED_AGENT = resolveConfiguredAgent(REQUESTED_AGENT_ID, CONFIGURED_AGENTS);
const MATCHED_WORKSPACE_AGENT = resolveWorkspaceAgent(EXPLICIT_WORKSPACE_DIR, CONFIGURED_AGENTS);
const ACTIVE_AGENT = REQUESTED_AGENT || MATCHED_WORKSPACE_AGENT || null;

export const DEFAULT_AGENT_ID = ACTIVE_AGENT?.id || null;
export const DEFAULT_MODEL =
  String(process.env.OPENMANAGER_DEFAULT_MODEL || '').trim() ||
  ACTIVE_AGENT?.model ||
  OPENCLAW_CONFIG?.agents?.defaults?.model?.primary ||
  null;
export const WORKSPACE_DIR =
  EXPLICIT_WORKSPACE_DIR ||
  ACTIVE_AGENT?.workspace ||
  OPENCLAW_CONFIG?.agents?.defaults?.workspace ||
  join(OPENCLAW_HOME, 'workspace');
export const PROJECTS_DIR = join(WORKSPACE_DIR, 'projects');
export const INDEX_FILE = join(PROJECTS_DIR, '.projects-index.json');
export const RUNTIME_DEFAULTS = {
  workspaceDir: WORKSPACE_DIR,
  defaultAgentId: DEFAULT_AGENT_ID,
  defaultModel: DEFAULT_MODEL,
  requestedAgentId: REQUESTED_AGENT_ID,
  source: {
    workspace: EXPLICIT_WORKSPACE_DIR ? 'env:workspace' : ACTIVE_AGENT?.workspace ? 'agent' : 'openclaw-default',
    model: process.env.OPENMANAGER_DEFAULT_MODEL ? 'env:model' : ACTIVE_AGENT?.model ? 'agent' : OPENCLAW_CONFIG?.agents?.defaults?.model?.primary ? 'openclaw-default' : 'none'
  }
};

export const mimeTypes = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  m4a: 'audio/mp4',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  pdf: 'application/pdf',
  txt: 'text/plain',
  md: 'text/markdown',
  csv: 'text/csv'
};

export async function ensureProjectsDir() {
  if (!existsSync(PROJECTS_DIR)) {
    await mkdir(PROJECTS_DIR, { recursive: true });
  }

  if (!existsSync(INDEX_FILE)) {
    await writeFile(
      INDEX_FILE,
      JSON.stringify({ projects: [], currentProject: null }, null, 2)
    );
  }
}

export async function readIndex() {
  await ensureProjectsDir();
  const content = await readFile(INDEX_FILE, 'utf-8');
  return JSON.parse(content);
}

export async function writeIndex(index) {
  await writeFile(INDEX_FILE, JSON.stringify(index, null, 2));
}

export async function getProjectOrThrow(name) {
  const index = await readIndex();
  const project = index.projects.find((item) => item.name === name);
  if (!project) {
    throw new Error('项目不存在');
  }
  return { index, project };
}
