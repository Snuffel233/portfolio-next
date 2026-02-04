/**
 * 学术成果配置
 */

import { Publication } from "@/interfaces/publication";

export const publicationsConfig = {
    enabled: true,
    showCover: true,
    showAbstract: true,
    showBadges: true,
    displayStyle: "citation" as "card" | "citation", // 显示样式：卡片或引用
    defaultCitationFormat: "bibtex" as const,
    availableCitationFormats: ["bibtex", "apa", "mla", "chicago"] as const,
    data: [
        {
            id: "test-publication-1",
            title: "A Test Publication Title",
            authors: ["John Doe", "Jane Smith"],
            journal: "Journal of Test",
            volume: "1",
            issue: "1",
            pages: "1-10",
            coverImage: "",
            year: 2025,
            doi: "10.0000/test.2025.001",
            abstract: "This is a test abstract for the publication. It describes the research findings and methodology used in the study.",
            casOrCcf: "CAS Q1",
            impactFactor: "10.0",
            jcrQuartile: "Q1",
            bibtex: `@article{doe2025test,
  title={A Test Publication Title},
  author={Doe, John and Smith, Jane},
  journal={Journal of Test},
  volume={1},
  number={1},
  pages={1-10},
  year={2025},
  publisher={Test Publisher},
  doi={10.0000/test.2025.001}
}`,
            requestEmail: {
                enabled: true,
            },
        },
    ] as Publication[],
};
