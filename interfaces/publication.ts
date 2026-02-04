export interface Publication {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  volume?: string;
  issue?: string;
  pages?: string;
  year: number;
  doi: string;
  abstract: string;
  coverImage?: string; // 改为可选
  bibtex: string;
  casOrCcf?: string; // 中科院分区或CCF分区，例如 "CAS Q1" 或 "CCF A"
  impactFactor?: string; // 影响因子
  jcrQuartile?: string; // JCR分区，例如 "Q1"
  isIEEETrans?: boolean; // 是否为IEEE Trans系列
  requestEmail?: {
    enabled: boolean; // 是否启用申请功能
    subject?: string; // 邮件主题（可选，默认自动生成）
    body?: string; // 邮件正文模板（可选，默认自动生成）
  };
}
