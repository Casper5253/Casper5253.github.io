import type { ImageMetadata } from 'astro';
import hxArticle from '../assets/hx/hx-article-top.png';
import hxTeam from '../assets/hx/hx-figure-1.png';
import hxRouter from '../assets/hx/hx-figure-3.png';
import hxCost from '../assets/hx/hx-figure-4.png';
import hxCompaction from '../assets/hx/hx-figure-6.png';
import qlArticle from '../assets/quantlab/quantlab-article-top.png';
import qlTimeline from '../assets/quantlab/quantlab-figure-1.png';
import qlHurdles from '../assets/quantlab/quantlab-figure-2.png';
import filmBay from '../assets/film/bay-at-dusk.jpg';
import filmAboveBelow from '../assets/film/above-below.jpg';
import filmTitleReveal from '../assets/film/title-reveal.jpg';
import filmReef from '../assets/film/reef.jpg';
import filmEnergy from '../assets/film/music-energy-map.png';
import memoryGraph from '../assets/agentmem/memory-graph.png';
import jotariumLanding from '../assets/jotarium/landing.png';
import jotariumReview from '../assets/jotarium/needs-you.png';
import jotariumBestiary from '../assets/jotarium/bestiary.png';
import jotariumSummoning from '../assets/jotarium/summoning.png';
import jotariumAchievements from '../assets/jotarium/achievements.png';
import talkTitle from '../assets/talk/title.png';
import talkReview from '../assets/talk/review.png';
import talkWorkspace from '../assets/talk/workspace.png';
import wealthopsAsk from '../assets/wealthops/ask-mas.png';
import wealthopsDashboard from '../assets/wealthops/dashboard.png';
import livingWorldTurn from '../assets/living-world/play-turn.png';
import livingWorldResult from '../assets/living-world/result.png';
import livingWorldGive from '../assets/living-world/give.png';
import gardenRainDesktop from '../assets/garden-rain/desktop.png';
import gardenRainPhone from '../assets/garden-rain/phone.png';

/**
 * Every image the site shows from real work. `print` marks a light document (article page or figure)
 * that is dimmed slightly and framed as a lit print on the dark page; photographs and dark images are not.
 * `focus` is the object-position used when the image is cropped into a stack card.
 */
export interface Artifact {
  image: ImageMetadata;
  title: string;
  /** Short label on the card: what you are looking at, in a few words. */
  label: string;
  caption: string;
  alt: string;
  project: string;
  print: boolean;
  /** True when the image is dark, so the dialog shows it on a dark backdrop instead of the cream one. */
  dark?: boolean;
  focus?: string;
}

export const ARTIFACTS = {
  'hx-article': {
    image: hxArticle, project: 'hx', print: true, focus: 'top',
    title: 'The hx field report', label: 'Article opening',
    caption: 'The opening of "Herding three coding agents on one budget": a terminal with three agents in their panes, and the question of who does which job.',
    alt: 'The opening of the hx article: a headline above a dark terminal window split into three agent panes.',
  },
  'hx-team': {
    image: hxTeam, project: 'hx', print: true,
    title: 'One feature, three agents', label: 'Lead, worker, reviewer',
    caption: 'The lead plans and checks the budget, a cheap model writes the code, and a model from a different vendor reviews it. Every message is a single line typed from one pane into another.',
    alt: 'Figure: three columns of short messages passed between a lead agent, an implementer and a reviewer.',
  },
  'hx-router': {
    image: hxRouter, project: 'hx', print: true,
    title: 'The router in miniature', label: 'How a task gets a model',
    caption: 'Stages run in order and the first one that decides wins. The real version also weighs each pool\'s headroom, which files each agent owns, and whether a warm session already has the right model loaded.',
    alt: 'Figure: a row of decision stages from attempt count to model ladder, ending in a routing decision.',
  },
  'hx-cost': {
    image: hxCost, project: 'hx', print: true,
    title: 'Same five tasks, very different bills', label: 'Seven models, measured',
    caption: 'Bar length is the cost of running all five benchmark tasks once; the label after it is how many passed. The most expensive model was not the most reliable.',
    alt: 'Bar chart of seven coding models: cost for five tasks and how many tasks each passed.',
  },
  'hx-compaction': {
    image: hxCompaction, project: 'hx', print: true,
    title: 'A real compaction', label: '310K to 31.6K tokens',
    caption: 'The implementer had grown to about 310K tokens. Afterwards it held 31.6K in the same session, and it built the next feature by reusing a function it had written before the summary.',
    alt: 'Figure: a context-size bar dropping from about 310K tokens to 31.6K tokens after compaction.',
  },
  'ql-article': {
    image: qlArticle, project: 'quantlab', print: true, focus: 'top',
    title: 'The QuantLab field report', label: 'Article opening',
    caption: 'The opening of "What Would an Agentic AI Quant Researcher Do?": six and a half hours from a one-page brief to a working research lab.',
    alt: 'The opening of the QuantLab article: headline, standfirst and four headline numbers.',
  },
  'ql-timeline': {
    image: qlTimeline, project: 'quantlab', print: true,
    title: 'One day, by deliverable', label: 'Who built what, and when',
    caption: 'Each bar spans the commits that built one deliverable, coloured by the agent that built it, from 11:30 to 18:30.',
    alt: 'Timeline chart from 11:30 to 18:30 with one bar per deliverable, coloured by the agent that built it.',
  },
  'ql-hurdles': {
    image: qlHurdles, project: 'quantlab', print: true, focus: 'top',
    title: 'Three hurdles, thirteen strategies', label: 'None clears all three',
    caption: 'Each row is one famous strategy with its three pass criteria, written down before any data was touched. At the registered setting none clears all of them.',
    alt: 'Table of thirteen strategies, each with a pass or fail mark for three hurdles; none passes all three.',
  },
  'film-bay': {
    image: filmBay, project: 'film', print: false, dark: true,
    title: 'Labuan Bajo at dusk', label: 'The bay at dusk',
    caption: 'A still from the 14-minute travel film I directed while an AI agent did the editing in DaVinci Resolve.',
    alt: 'Aerial view of a bay at dusk with dozens of small boats, a pier and dark islands under a pink sky.',
  },
  'film-above-below': {
    image: filmAboveBelow, project: 'film', print: false, dark: true,
    title: 'Above and below', label: 'Above and below',
    caption: 'A split-screen transition in the film: the reef seen from the drone, then from underwater.',
    alt: 'Split frame: shallow turquoise water from above on the left, a coral reef underwater on the right, titled Above and Below.',
  },
  'film-title-reveal': {
    image: filmTitleReveal, project: 'film', print: false, dark: true,
    title: 'Title reveal', label: 'Footage inside the letters',
    caption: 'The film\'s destination title: the footage plays inside the letters, then one stroke opens out to fill the frame. The agent built it as a separate layer so the footage underneath stayed untouched.',
    alt: 'The words LABUAN BAJO in large letters on black, with aerial footage of a harbour and trees visible through the letter shapes.',
  },
  'film-reef': {
    image: filmReef, project: 'film', print: false, dark: true,
    title: 'The reef', label: 'The reef',
    caption: 'Underwater footage cut into the film to the music\'s energy.',
    alt: 'Schools of small fish swimming over a coral reef in clear blue water.',
  },
  'film-energy': {
    image: filmEnergy, project: 'film', print: false, dark: true,
    title: 'Music energy map', label: 'Cut to the beat',
    caption: 'The agent\'s analysis of each track\'s energy over time, used to place the cuts.',
    alt: 'Chart of several music tracks, each a line of loudness over time with marked peaks.',
  },
  'memory-graph': {
    image: memoryGraph, project: 'agentmem', print: false, dark: true,
    title: 'The memory graph', label: 'Notes and how they link',
    caption: 'The notes in the shared memory and the links between them: project hubs with their sessions around them.',
    alt: 'A network graph on a dark background: several hub nodes, each surrounded by dozens of linked smaller nodes.',
  },
  'jotarium-landing': {
    image: jotariumLanding, project: 'jotarium', print: true,
    title: 'Jotarium.com', label: 'Product and download',
    caption: 'The Jotarium landing page: "Your work, with a little wonder around the edges", and the download for Windows and Mac.',
    alt: 'The Jotarium landing page with the headline "Your work, with a little wonder around the edges", the Download Jotarium 1.0.0 button, and a pixel-art fire fox and owlet.',
  },
  'jotarium-review': {
    image: jotariumReview, project: 'jotarium', print: true,
    title: 'What needs you', label: 'The Review inbox',
    caption: 'The Needs you inbox on the synthetic talk save: a Decide card for the Friday bake order and a Check card for the bake schedule. Only work that needs a decision reaches this page.',
    alt: 'Jotarium Needs you page with a Decide card and a Check card, on the synthetic talk save.',
  },
  'jotarium-bestiary': {
    image: jotariumBestiary, project: 'jotarium', print: true,
    title: 'The bestiary', label: 'Creatures and their lines',
    caption: 'The Bestiary on the synthetic talk save: the Ember line has three stages discovered, while the Gale, Leaf and Rain lines are still silhouettes.',
    alt: 'Jotarium Bestiary with three discovered Ember creatures and several silhouette entries.',
  },
  'jotarium-summoning': {
    image: jotariumSummoning, project: 'jotarium', print: true,
    title: 'Summoning shrine', label: 'A pull and its result',
    caption: 'The Summoning Shrine on the synthetic talk save, with the summon options and the latest saved result.',
    alt: 'Jotarium Summoning Shrine with summon options and the latest result on the right.',
  },
  'jotarium-achievements': {
    image: jotariumAchievements, project: 'jotarium', print: true,
    title: 'Achievements', label: 'Progress on the profile',
    caption: 'The profile achievements on the synthetic talk save: 40 of 565 earned. The rest are the long tail of work milestones.',
    alt: 'Jotarium profile achievements page with 40 of 565 earned on the synthetic talk save.',
  },
  'talk-title': {
    image: talkTitle, project: 'talk', print: true, dark: true,
    title: 'Building with a team of agents', label: 'The title slide',
    caption: 'The opening slide of the 27 November talk on the tooling and skills behind an in-control, efficient agentic building setup.',
    alt: 'Dark title slide reading "Building with a team of agents" with the subtitle about tooling and skills.',
  },
  'talk-review': {
    image: talkReview, project: 'talk', print: true,
    title: 'Nobody checks their own work', label: 'Cross-model review',
    caption: 'From the talk: Devin and DeepSeek build in separate worktrees, Codex from another model family reviews, and faults go back to the builder before anything merges.',
    alt: 'Slide titled "Nobody checks their own work" showing a flow from lead to worktrees, builders, a Codex review step and a merge.',
  },
  'talk-workspace': {
    image: talkWorkspace, project: 'talk', print: true,
    title: 'Jotarium is where the agents and I meet', label: 'The shared workspace',
    caption: 'From the talk: Jotarium sits between me and the agents, with ideas, tasks and the Needs you inbox on one side and agent updates over MCP on the other.',
    alt: 'Slide titled "Jotarium is where the agents and I meet" with Me on the left, Jotarium in the middle, Agents on the right and supporting tools below.',
  },
  'wealthops-ask': {
    image: wealthopsAsk, project: 'wealthops', print: true,
    title: 'Ask MAS', label: 'A question and its sources',
    caption: 'The Ask MAS tab on seeded mock data: a plain-language question, the activity it matched, and the route to the graph answer. No client data is shown.',
    alt: 'WealthOps Ask MAS tab with a question form, suggested questions and a date field, marked Seeded / mock data only.',
  },
  'wealthops-dashboard': {
    image: wealthopsDashboard, project: 'wealthops', print: true,
    title: 'Advisor dashboard', label: 'Seeded client book',
    caption: 'The advisor dashboard on mock clients: total assets, allocation against target, and the items that need attention. Every figure is synthetic.',
    alt: 'WealthOps dashboard on two mock clients, with allocation bars and recent activity, marked Demo data.',
  },
  'livingworld-turn': {
    image: livingWorldTurn, project: 'living-world', print: false, dark: true,
    title: 'A turn in Thornwick', label: 'People, coin and choices',
    caption: 'A turn in the play page: who is in the homes, the suggested actions, and the narrator explaining what changed since the last move.',
    alt: 'Living World play page with a list of villagers, three suggested actions, an input box and a narrator panel.',
  },
  'livingworld-result': {
    image: livingWorldResult, project: 'living-world', print: true,
    title: 'The end of a run', label: 'A short result screen',
    caption: 'The result screen after a blind-read session: one right out of eight decided, which is not better than chance.',
    alt: 'Living World result screen reading one right out of eight decided, not better than chance, with a Start over button.',
  },
  'livingworld-give': {
    image: livingWorldGive, project: 'living-world', print: false, dark: true,
    title: 'A failed promise', label: 'The journal remembers',
    caption: 'Trying to give Cedric a coin with none in hand: the narrator and the journal both record the attempt, so the town can remember it later.',
    alt: 'Living World play page showing a failed attempt to give Cedric one coin, with the journal below.',
  },
  'gardenrain-desktop': {
    image: gardenRainDesktop, project: 'garden-rain', print: true,
    title: 'Garden rain at desktop width', label: 'The map and the forecast',
    caption: 'The rain page at desktop width: 47 NEA forecast areas with their chance of rain, the radar legend, and the forecast time slider.',
    alt: 'Garden rain desktop page with a map of Singapore forecast areas each showing 45 percent, a radar legend and a forecast slider.',
  },
  'gardenrain-phone': {
    image: gardenRainPhone, project: 'garden-rain', print: true,
    title: 'Garden rain on a phone', label: 'Built for one hand',
    caption: 'The same page at phone width: the area card and the no-forecast state, with the map still readable.',
    alt: 'Garden rain phone page with the Ang Mo Kio area card showing no forecast for this time and the map behind it.',
  },
} satisfies Record<string, Artifact>;

export type ArtifactId = keyof typeof ARTIFACTS;
export const ARTIFACT_IDS = Object.keys(ARTIFACTS) as [ArtifactId, ...ArtifactId[]];
