import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  profile as defaultProfile,
  aboutText as defaultAboutText,
  skills as defaultSkills,
  projects as defaultProjects,
  experience as defaultExperience,
  type Skill as BaseSkill,
  type Project as BaseProject,
  type Experience as BaseExperience,
} from "@/data/portfolio";

export interface Skill extends BaseSkill {
  id?: string;
}

export interface Project extends BaseProject {
  id?: string;
}

export interface Experience extends BaseExperience {
  id?: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  resumeUrl?: string;
}

export interface PortfolioData {
  profile: Profile;
  aboutText: string;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
}

interface PortfolioContextType {
  data: PortfolioData;
  loading: boolean;
}

const defaultPortfolioData: PortfolioData = {
  profile: defaultProfile,
  aboutText: defaultAboutText,
  skills: defaultSkills,
  projects: defaultProjects,
  experience: defaultExperience,
};

const PortfolioContext = createContext<PortfolioContextType>({
  data: defaultPortfolioData,
  loading: false,
});

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [data, setData] = useState<PortfolioData>(defaultPortfolioData);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // Connect to Render cloud backend (or custom VITE_API_URL) with local static data fallback
    const remoteApiUrl =
      import.meta.env.VITE_API_URL ||
      "https://portfolio-admin-server-q4jg.onrender.com";
    if (!remoteApiUrl) return;

    let isMounted = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);
    setLoading(true);

    fetch(`${remoteApiUrl.replace(/\/$/, "")}/api/portfolio`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch remote portfolio data");
        return res.json();
      })
      .then((remoteData) => {
        if (isMounted && remoteData && remoteData.profile) {
          const remoteProjects: Project[] = Array.isArray(remoteData.projects)
            ? remoteData.projects
            : [];
          const remoteKeys = new Set(
            remoteProjects.map((p) => (p.repo || p.title).trim().toLowerCase()),
          );
          const missingDefaults = defaultProjects.filter(
            (p) => !remoteKeys.has((p.repo || p.title).trim().toLowerCase()),
          );
          setData({
            ...remoteData,
            projects: [...missingDefaults, ...remoteProjects],
          });
        }
      })
      .catch((err: unknown) => {
        if (isMounted) {
          const message = err instanceof Error ? err.message : String(err);
          console.warn(
            "Could not load remote portfolio data, using local fallback:",
            message,
          );
        }
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const contextValue = useMemo(() => ({ data, loading }), [data, loading]);

  return (
    <PortfolioContext.Provider value={contextValue}>
      {children}
    </PortfolioContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const usePortfolio = () => useContext(PortfolioContext);
