// Data-access layer. Every page reads content through the functions
// below instead of importing data/*.js directly. That indirection is
// what lets a real backend replace static data later with zero changes
// to any page or component.
//
// How the swap works:
//   Set VITE_API_BASE_URL (e.g. in a Vercel env var, or a local .env file)
//   to a live Node API base URL, and every function below automatically
//   starts fetching from `${VITE_API_BASE_URL}/events`, `/projects`, etc.
//   instead of returning the bundled sample data. No component changes
//   needed — see .env.example.
import { siteConfig } from "../data/siteConfig";
import { events } from "../data/events";
import { projects } from "../data/projects";
import { achievements } from "../data/achievements";
import { team } from "../data/team";
import { gallery } from "../data/gallery";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

function resolve(localData, endpoint) {
  if (API_BASE) {
    return fetch(`${API_BASE}${endpoint}`).then((res) => {
      if (!res.ok) throw new Error(`Request to ${endpoint} failed: ${res.status}`);
      return res.json();
    });
  }
  return new Promise((resolvePromise) => {
    setTimeout(() => resolvePromise(localData), 0);
  });
}

export const getSiteConfig = () => resolve(siteConfig, "/config");
export const getEvents = () => resolve(events, "/events");
export const getProjects = () => resolve(projects, "/projects");
export const getAchievements = () => resolve(achievements, "/achievements");
export const getTeamMembers = () => resolve(team, "/team");
export const getGalleryItems = () => resolve(gallery, "/gallery");
