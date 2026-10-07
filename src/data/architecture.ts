// Data for the Azure architecture diagram (Architecture.tsx).
// The diagram is drawn from these lists, so to add a box or an
// arrow you only add one line here.

import type { LogoKey } from './images'

// x, y = position   w, h = size   icon = a logo key OR an emoji
export type ArchNode = {
  x: number; y: number; w: number; h: number
  title: string; sub: string
  icon: LogoKey | string
  info: string
}

export const archNodes: ArchNode[] = [
  { x: 20, y: 195, w: 110, h: 70, title: 'Users', sub: 'Web browser', icon: '🌐', info: 'Opens the app in a browser over HTTPS.' },
  { x: 200, y: 195, w: 140, h: 70, title: 'App Gateway', sub: 'WAF · Public IP', icon: 'agw', info: 'Single secure public entry point; the WAF blocks common web attacks.' },
  { x: 400, y: 130, w: 200, h: 70, title: 'React UI', sub: 'TypeScript container', icon: 'react', info: 'Serves the React + TypeScript front end.' },
  { x: 400, y: 240, w: 200, h: 70, title: '.NET API', sub: 'ASP.NET Core container', icon: 'net', info: 'Handles business logic, authentication and video transcription.' },
  { x: 660, y: 240, w: 140, h: 70, title: 'Azure SQL', sub: 'Users · videos', icon: 'sql', info: 'Stores users, videos and transcripts.' },
  { x: 835, y: 90, w: 140, h: 70, title: 'Key Vault', sub: 'Secrets', icon: 'kv', info: 'Stores sensitive configuration and secrets securely.' },
  { x: 835, y: 195, w: 140, h: 70, title: 'Managed Identity', sub: 'No stored creds', icon: '🔑', info: 'Lets Azure resources authenticate without storing credentials.' },
  { x: 835, y: 300, w: 140, h: 70, title: 'Log Analytics', sub: 'Logs & metrics', icon: '📊', info: 'Collects logs and metrics for monitoring.' },
  { x: 20, y: 430, w: 110, h: 60, title: 'Developer', sub: 'git push', icon: '💻', info: 'Writes code and pushes it to GitHub.' },
  { x: 185, y: 430, w: 110, h: 60, title: 'GitHub', sub: 'Source control', icon: 'gh', info: 'Stores the source code.' },
  { x: 335, y: 430, w: 130, h: 60, title: 'Azure DevOps', sub: 'CI/CD pipeline', icon: 'ado', info: 'Builds, tests and deploys automatically on every push.' },
  { x: 500, y: 430, w: 120, h: 60, title: 'Terraform', sub: 'IaC', icon: 'tf', info: 'Creates all Azure resources from code.' },
  { x: 650, y: 430, w: 130, h: 60, title: 'ACR', sub: 'Image registry', icon: 'acr', info: 'Azure Container Registry stores the Docker images built by the pipeline.' },
]

// Arrows: an SVG path + whether it is dashed (config/secrets traffic)
export const archEdges: { path: string; dashed: boolean }[] = [
  { path: 'M130 230H200', dashed: false },
  { path: 'M340 230H370V165H400', dashed: false },
  { path: 'M500 200V240', dashed: false },
  { path: 'M600 275H660', dashed: false },
  { path: 'M620 125H835', dashed: true },
  { path: 'M620 230H835', dashed: true },
  { path: 'M620 335H835', dashed: true },
  { path: 'M130 460H185', dashed: false },
  { path: 'M295 460H335', dashed: false },
  { path: 'M465 460H500', dashed: false },
  { path: 'M545 430V390', dashed: false },
  { path: 'M400 490V512H715V490', dashed: false },
  { path: 'M715 430V400H580V360', dashed: false },
]

// Small text labels sitting on the arrows
export const archLabels: [number, number, string][] = [
  [135, 223, 'HTTPS'],
  [640, 119, 'secrets'],
  [640, 224, 'identity'],
  [640, 329, 'telemetry'],
  [553, 412, 'provisions'],
  [722, 418, 'pull image'],
  [500, 506, 'docker push'],
]

// Dashed coloured rectangles that group the boxes (Azure, VNet, Container Apps)
export const archZones: {
  x: number; y: number; w: number; h: number; r: number
  color: string; opacity: number
  label: string; lx: number; ly: number; labelColor?: string
}[] = [
  { x: 160, y: 20, w: 825, h: 510, r: 14, color: '#38bdf8', opacity: 0.45, label: 'Microsoft Azure · Resource Group', lx: 176, ly: 40 },
  { x: 180, y: 60, w: 640, h: 330, r: 12, color: '#818cf8', opacity: 0.5, label: 'Virtual Network', lx: 196, ly: 80 },
  { x: 380, y: 90, w: 240, h: 270, r: 12, color: '#a855f7', opacity: 0.55, label: 'Container Apps Environment', lx: 392, ly: 108, labelColor: '#c084fc' },
]
