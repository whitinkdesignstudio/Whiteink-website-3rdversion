import type { ReactNode } from 'react';
/** One service group on the services page. t = title, i = icon, a = service page, s = short line, l = list split by | */
export interface ServiceGroup {
  t: string;
  id: string;
  i: string;
  a: string;
  s: string;
  l: string;
}
/** name, line, clients written as "Name:logo:page" split by | */
export type Industry = [name: string, line: string, clients: string];
export type Site = [image: string, name: string, kind: string, clientId: string];
export type VideoReview = [image: string, name: string, role: string, url: string];
export type Pair = [title: string, text: string];
export type ServiceLink = [id: string, name: string, group: string, picture: string];
export type Person = [name: string, role: string, photo: string, placeholder: string, linkedin?: string];
export type Year = [year: string, title: string, text: string, team: number];
export type GoogleReview = [words: string, name: string, about: string];
export type WorkItem = [image: string, title: string, text?: string, placeholder?: string, link?: string];
export type WorkGroup = [title: string, layout: string, line: string, items: WorkItem[]];
export type Reel = [
  image: string,
  views: string,
  client: string,
  clientId: string,
  line: string,
  code: string,
];
export type Story = [
  clientId: string,
  name: string,
  logo: string,
  colour: string,
  image: string,
  line: string,
  tags: string,
];
export type StepKind = 'U' | 'T' | 'D' | 'M' | 'C' | 'F';
/** One client story. sv = [service, what we did, service page], st = [step kind, title, text], im = [image, caption], li = [label, link] */
export interface Client {
  id: string;
  n: string;
  g: number;
  l: string;
  c: string;
  m: string;
  h: string;
  p: string;
  st: [StepKind, string, string][];
  sv: [string, string, string][];
  im: [string, string][];
  li: [string, string][];
  q?: [string, string];
  mt: string;
  md: string;
}
/** One service page. k = heading, p = promise, w = good for, t = how we think, s = steps, q = questions */
export interface Service {
  id: string;
  n: string;
  k: string;
  g: string;
  p: string;
  w: string;
  t: string;
  get: string[];
  need: string;
  no: string;
  s: [string, string, string, string][];
  q: [string, string][];
  i: string;
  c?: [string, string][];
  mt: string;
  md: string;
}
/** One blog article. b = sections, q = questions and answers, src = sources */
export interface Post {
  id: string;
  c: string;
  cat: string;
  svc: [href: string, label: string];
  t: string;
  mt: string;
  md: string;
  alt: string;
  s: string;
  min: number;
  b: { title: string; body: ReactNode }[];
  q: { title: string; body: ReactNode }[];
  src: [url: string, label: string][];
  grp?: string;
  sv?: string[];
  im?: string;
  trend?: number;
}
