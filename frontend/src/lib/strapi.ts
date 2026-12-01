import qs from 'qs';
import {
  FALLBACK_EXPERIENCES,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
  FALLBACK_SETTING,
  FALLBACK_SKILLS,
  FALLBACK_STORIES,
} from '@/data/fallback';
import type {
  ExperienceItem,
  PortfolioPayload,
  ProjectItem,
  ServiceItem,
  SiteSetting,
  SkillGroup,
  StoryItem,
} from '@/types';

const STRAPI_BASE = (
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  'http://127.0.0.1:1337'
).replace(/\/$/, '');

const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || '';

export function resolveStrapiMedia(media: unknown): string | undefined {
  if (!media || typeof media !== 'object') return undefined;
  const m = media as { url?: string; data?: { url?: string; attributes?: { url?: string } } };
  const rawUrl = m.url || m.data?.url || m.data?.attributes?.url;
  if (!rawUrl) return undefined;
  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) return rawUrl;
  return `${STRAPI_BASE}${rawUrl.startsWith('/') ? '' : '/'}${rawUrl}`;
}

async function fetchStrapi<T>(path: string, query?: Record<string, unknown>): Promise<T | null> {
  const queryString = query ? `?${qs.stringify(query, { encodeValuesOnly: true })}` : '';
  const url = `${STRAPI_BASE}/api${path}${queryString}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);

  try {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    if (STRAPI_TOKEN) {
      headers['Authorization'] = `Bearer ${STRAPI_TOKEN}`;
    }

    const res = await fetch(url, {
      headers,
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!res.ok) {
      return null;
    }

    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

interface StrapiListResponse<T> {
  data: T[];
}

interface StrapiSingleResponse<T> {
  data: T | null;
}

function mapStory(raw: Record<string, unknown>): StoryItem {
  return {
    documentId: String(raw.documentId || raw.id || ''),
    title: String(raw.title || ''),
    slug: String(raw.slug || ''),
    mood: (raw.mood as StoryItem['mood']) || 'Ngoding',
    excerpt: String(raw.excerpt || ''),
    body: String(raw.body || ''),
    coverImageUrl: resolveStrapiMedia(raw.coverImage),
    readTime: String(raw.readTime || '3 min read'),
    likes: Number(raw.likes ?? 0),
    tags: Array.isArray(raw.tags) ? (raw.tags as string[]) : [],
    isPinned: Boolean(raw.isPinned),
    publishedDate: String(raw.publishedDate || raw.publishedAt || '2026-11-01').slice(0, 10),
  };
}

function mapProject(raw: Record<string, unknown>): ProjectItem {
  return {
    documentId: String(raw.documentId || raw.id || ''),
    title: String(raw.title || ''),
    slug: String(raw.slug || ''),
    organization: String(raw.organization || ''),
    role: String(raw.role || ''),
    year: String(raw.year || ''),
    category: (raw.category as ProjectItem['category']) || 'Web App',
    featured: Boolean(raw.featured),
    sortOrder: Number(raw.sortOrder ?? 10),
    mockupType: String(raw.mockupType || 'web-app'),
    summary: String(raw.summary || ''),
    challenge: String(raw.challenge || ''),
    solution: String(raw.solution || ''),
    impact: String(raw.impact || ''),
    techStack: Array.isArray(raw.techStack) ? (raw.techStack as string[]) : [],
    metrics: Array.isArray(raw.metrics) ? (raw.metrics as ProjectItem['metrics']) : [],
    liveUrl: raw.liveUrl ? String(raw.liveUrl) : undefined,
    repoUrl: raw.repoUrl ? String(raw.repoUrl) : undefined,
    coverImageUrl: resolveStrapiMedia(raw.coverImage),
  };
}

function mapExperience(raw: Record<string, unknown>): ExperienceItem {
  return {
    documentId: String(raw.documentId || raw.id || ''),
    company: String(raw.company || ''),
    role: String(raw.role || ''),
    location: String(raw.location || ''),
    type: (raw.type as ExperienceItem['type']) || 'Work',
    periodLabel: String(raw.periodLabel || ''),
    startDate: String(raw.startDate || ''),
    isCurrent: Boolean(raw.isCurrent),
    highlights: Array.isArray(raw.highlights) ? (raw.highlights as string[]) : [],
    sortOrder: Number(raw.sortOrder ?? 10),
  };
}

function mapService(raw: Record<string, unknown>): ServiceItem {
  return {
    documentId: String(raw.documentId || raw.id || ''),
    number: String(raw.number || '01'),
    title: String(raw.title || ''),
    slug: String(raw.slug || ''),
    description: String(raw.description || ''),
    highlights: Array.isArray(raw.highlights) ? (raw.highlights as string[]) : [],
    mockupKey: String(raw.mockupKey || 'ui-ux'),
    sortOrder: Number(raw.sortOrder ?? 10),
  };
}

function mapSkill(raw: Record<string, unknown>): SkillGroup {
  return {
    documentId: String(raw.documentId || raw.id || ''),
    category: String(raw.category || ''),
    sortOrder: Number(raw.sortOrder ?? 10),
    items: Array.isArray(raw.items) ? (raw.items as SkillGroup['items']) : [],
  };
}

export async function getPortfolioData(): Promise<PortfolioPayload> {
  const [settingRes, storiesRes, projectsRes, experiencesRes, servicesRes, skillsRes] =
    await Promise.all([
      fetchStrapi<StrapiSingleResponse<Record<string, unknown>>>('/site-setting'),
      fetchStrapi<StrapiListResponse<Record<string, unknown>>>('/stories', {
        populate: 'coverImage',
        sort: ['isPinned:desc', 'publishedDate:desc'],
        pagination: { pageSize: 50 },
      }),
      fetchStrapi<StrapiListResponse<Record<string, unknown>>>('/projects', {
        populate: 'coverImage',
        sort: ['sortOrder:asc'],
        pagination: { pageSize: 50 },
      }),
      fetchStrapi<StrapiListResponse<Record<string, unknown>>>('/experiences', {
        sort: ['sortOrder:asc'],
        pagination: { pageSize: 50 },
      }),
      fetchStrapi<StrapiListResponse<Record<string, unknown>>>('/services', {
        sort: ['sortOrder:asc'],
        pagination: { pageSize: 20 },
      }),
      fetchStrapi<StrapiListResponse<Record<string, unknown>>>('/skills', {
        sort: ['sortOrder:asc'],
        pagination: { pageSize: 20 },
      }),
    ]);

  const cmsConnected = Boolean(storiesRes || projectsRes || settingRes);

  const setting: SiteSetting = settingRes?.data
    ? {
        ...FALLBACK_SETTING,
        siteName: String(settingRes.data.siteName || FALLBACK_SETTING.siteName),
        ownerName: String(settingRes.data.ownerName || FALLBACK_SETTING.ownerName),
        headlineTop: String(settingRes.data.headlineTop || FALLBACK_SETTING.headlineTop),
        headlineBottom: String(settingRes.data.headlineBottom || FALLBACK_SETTING.headlineBottom),
        roleTitle: String(settingRes.data.roleTitle || FALLBACK_SETTING.roleTitle),
        shortBio: String(settingRes.data.shortBio || FALLBACK_SETTING.shortBio),
        aboutHeading: String(settingRes.data.aboutHeading || FALLBACK_SETTING.aboutHeading),
        aboutDescription: String(
          settingRes.data.aboutDescription || FALLBACK_SETTING.aboutDescription
        ),
        location: String(settingRes.data.location || FALLBACK_SETTING.location),
        email: String(settingRes.data.email || FALLBACK_SETTING.email),
        linkedinUrl: String(settingRes.data.linkedinUrl || FALLBACK_SETTING.linkedinUrl),
        githubUrl: String(settingRes.data.githubUrl || FALLBACK_SETTING.githubUrl),
        instagramUrl: String(settingRes.data.instagramUrl || FALLBACK_SETTING.instagramUrl),
        yearsExp: String(settingRes.data.yearsExp || FALLBACK_SETTING.yearsExp),
        cvUrl: String(settingRes.data.cvUrl || FALLBACK_SETTING.cvUrl),
        themePreset: (settingRes.data.themePreset as SiteSetting['themePreset']) || FALLBACK_SETTING.themePreset,
        customAccentHex: String(settingRes.data.customAccentHex || FALLBACK_SETTING.customAccentHex),
        cardStyle: (settingRes.data.cardStyle as SiteSetting['cardStyle']) || FALLBACK_SETTING.cardStyle,
      }
    : FALLBACK_SETTING;

  const stories = storiesRes?.data?.length
    ? storiesRes.data.map(mapStory)
    : FALLBACK_STORIES;

  const projects = projectsRes?.data?.length
    ? projectsRes.data.map(mapProject)
    : FALLBACK_PROJECTS;

  const experiences = experiencesRes?.data?.length
    ? experiencesRes.data.map(mapExperience)
    : FALLBACK_EXPERIENCES;

  const services = servicesRes?.data?.length
    ? servicesRes.data.map(mapService)
    : FALLBACK_SERVICES;

  const skills = skillsRes?.data?.length
    ? skillsRes.data.map(mapSkill)
    : FALLBACK_SKILLS;

  return {
    setting,
    stories,
    projects,
    experiences,
    services,
    skills,
    cmsConnected,
  };
}

export async function getStoryBySlug(slug: string): Promise<{
  story: StoryItem | null;
  related: StoryItem[];
  cmsConnected: boolean;
}> {
  const { stories, cmsConnected } = await getPortfolioData();
  const story = stories.find((s) => s.slug === slug) || null;
  const related = stories.filter((s) => s.slug !== slug).slice(0, 3);
  return { story, related, cmsConnected };
}

export async function getProjectBySlug(slug: string): Promise<{
  project: ProjectItem | null;
  related: ProjectItem[];
  cmsConnected: boolean;
}> {
  const { projects, cmsConnected } = await getPortfolioData();
  const project = projects.find((p) => p.slug === slug) || null;
  const related = projects.filter((p) => p.slug !== slug).slice(0, 3);
  return { project, related, cmsConnected };
}
