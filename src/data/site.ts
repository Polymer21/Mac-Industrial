import type { ImageMetadata } from "astro";

export const phoneDisplay = "801-898-6529";
export const phoneHref = "tel:8018986529";
export const email = "thoyt70@gmail.com";
export const emailHref = "mailto:thoyt70@gmail.com";

export const services = [
  {
    number: "01",
    title: "Machine & equipment repair",
    body: "CNC lathes and mills, band saws, panel saws and production equipment, diagnosed and back in service.",
  },
  {
    number: "02",
    title: "Electrical troubleshooting",
    body: "Tracking down controls and power faults on industrial equipment, plus panel and circuit documentation.",
  },
  {
    number: "03",
    title: "Compressed air systems",
    body: "Compressor service, leak hunting and air system troubleshooting.",
  },
  {
    number: "04",
    title: "Cranes & material handling",
    body: "Overhead crane and forklift maintenance, plus certified forklift operator training.",
  },
  {
    number: "05",
    title: "Preventive maintenance",
    body: "PM schedules, equipment records and parts sourcing so problems get caught before they stop the line.",
  },
  {
    number: "06",
    title: "On-call & contract work",
    body: "Fill a gap in your maintenance team for a project, a shutdown or ongoing coverage.",
  },
] as const;

export const serviceDetails = [
  {
    label: "Certifications",
    value: "Forklift operator & instructor · First aid · B.S. Business Management",
  },
  {
    label: "Service area",
    value: "Serving Kaysville and Northern Utah",
  },
  {
    label: "Response",
    value:
      "Call or send a quick note about the equipment and the problem. I'll get back to you the same day.",
  },
] as const;

/**
 * Gallery slots. Leave `image` unset to keep the labelled placeholder.
 * To swap in a real photo:
 *   import current1 from "../assets/work/current-1.jpg";
 *   { caption: "What the photo actually shows", image: current1, wide: true }
 * Keep the caption and alt honest. Do not invent job photos.
 * `wide` is the desktop lead tile (616×280). `extra` is hidden at the 390 layout.
 */
export interface JobTile {
  caption: string;
  wide?: boolean;
  extra?: boolean;
  image?: ImageMetadata;
}

export const currentWork: JobTile[] = [
  { caption: "[Photo placeholder: Current job 1]", wide: true },
  { caption: "[Photo placeholder: Current job 2]" },
  { caption: "[Photo placeholder: Current job 3]", extra: true },
];

export const previousWork: JobTile[] = [
  { caption: "[Photo placeholder: Previous job 1]", wide: true },
  { caption: "[Photo placeholder: Previous job 2]" },
  { caption: "[Photo placeholder: Previous job 3]", extra: true },
];

export const stats = [
  { value: "13 yrs", label: "Running Hoyt's Auto Repair" },
  { value: "[YRS]", label: "Industrial maintenance experience" },
  { value: "6", label: "Core services" },
  { value: "Same day", label: "Reply to every request" },
] as const;
