import { Article } from "../../lib/types";
import microbialResistanceHierarchyInfographicImg from "./article_images/Microbial_Resistance_Hierarchy_Infographic.webp";
import pharmaceuticalSterilizationDecisionChartImg from "./article_images/Pharmaceutical_Sterilization_Decision_Chart.webp";

const article: Article = {
  "id": "RK-2026-001",
  "title": "how to use this application for managing new repo",
  "date": "2026-12-21",
  "tags": [
    "#Draft"
  ],
  "type": "report",
  "template": "standard",
  "readTime": "15 min",
  "author": {
    "name": "RKPatel-1996"
  },
  "excerpt": "this is excerpt",
  content: `<article>

<h2>Introduction</h2>
 This is my first article test @Mehta2015.

<figure class="science-figure" data-id="fig-pharmaceutical-sterilization-decision-chart">
  <img src="${pharmaceuticalSterilizationDecisionChartImg}" alt="Pharmaceutical_Sterilization_Decision_Chart.webp" />
  <figcaption>Figure: Description here @waterman2026.</figcaption>
</figure>

<p>Smoke-test verification note referencing @smith2025 with inline math \\(\\beta = 0.05\\).</p>

<p>$$\\frac{1}{2} + E = mc^2$$</p>

<figure class="science-figure" data-id="fig-microbial-resistance-hierarchy-infographic">
  <img src="${microbialResistanceHierarchyInfographicImg}" alt="Microbial_Resistance_Hierarchy_Infographic.webp" />
  <figcaption>Figure: Description here.</figcaption>
</figure>

</article>`,
};

export default article;
