/**
 * 网站配置文件
 * 集中管理所有内容、板块显示和设置
 */

import { personalConfig } from "./personal";
import { settingsConfig } from "./settings";
import { educationConfig } from "./education";
import { awardsConfig } from "./awards";
import { projectsConfig } from "./projects";
import { publicationsConfig } from "./publications";
import { newsConfig } from "./news";
import { resourcesConfig } from "./resources";

export const siteConfig = {
  ...personalConfig,
  ...settingsConfig,
  education: educationConfig,
  awards: awardsConfig,
  projects: projectsConfig,
  publications: publicationsConfig,
  news: newsConfig,
  resources: resourcesConfig,
};

export type SiteConfig = typeof siteConfig;
