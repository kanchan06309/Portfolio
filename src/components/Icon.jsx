import {
  Award, Bot, Boxes, BrainCircuit, Briefcase, ChartColumn, ChartLine, CodeXml, Compass, Cpu, Database, Filter, Gauge, GitBranch, Globe, GraduationCap, Layers, Map, MapPin, MessageSquareText, Navigation, Network, Plug, Search, Server, ShieldCheck, SlidersHorizontal, Sparkles, Telescope, Terminal, Workflow, Circle,
} from 'lucide-react';

// Lucide icons usable by name from data files. Add new ones here when you reference them.
const Lucide = { Award, Bot, Boxes, BrainCircuit, Briefcase, ChartColumn, ChartLine, CodeXml, Compass, Cpu, Database, Filter, Gauge, GitBranch, Globe, GraduationCap, Layers, Map, MapPin, MessageSquareText, Navigation, Network, Plug, Search, Server, ShieldCheck, SlidersHorizontal, Sparkles, Telescope, Terminal, Workflow, Circle };
import {
  SiPython, SiOpenjdk, SiFastapi, SiFlask, SiNodedotjs, SiExpress, SiPostgresql, SiMysql,
  SiMongodb, SiRedis, SiDocker, SiGit, SiGithub, SiPostman, SiRender, SiNumpy, SiPandas,
  SiScikitlearn, SiHuggingface, SiLangchain, SiLeaflet, SiLeetcode,
} from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';

// Brand logos (Simple Icons). Keys are referenced from src/data/*.js
const brands = {
  python: SiPython, java: SiOpenjdk, fastapi: SiFastapi, flask: SiFlask, node: SiNodedotjs,
  express: SiExpress, postgres: SiPostgresql, mysql: SiMysql, mongodb: SiMongodb, redis: SiRedis,
  docker: SiDocker, git: SiGit, github: SiGithub, postman: SiPostman, render: SiRender,
  numpy: SiNumpy, pandas: SiPandas, sklearn: SiScikitlearn, huggingface: SiHuggingface,
  langchain: SiLangchain, leaflet: SiLeaflet, leetcode: SiLeetcode, linkedin: FaLinkedin,
};

export function isBrand(name) {
  return Boolean(brands[name]);
}

/** Renders a brand logo by key, or any Lucide icon by its component name. */
export default function Icon({ name, size = 18, className = '', style, ...rest }) {
  const Brand = brands[name];
  if (Brand) return <Brand size={size} className={className} style={style} aria-hidden="true" {...rest} />;
  const L = Lucide[name] || Lucide.Circle;
  return <L size={size} className={className} style={style} aria-hidden="true" strokeWidth={1.75} {...rest} />;
}
