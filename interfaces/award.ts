export type Award = {
  id: string;
  description: string | { zh: string; en: string }; // 一句话描述，包含奖项名称和等级
  level?: string | { zh: string; en: string }; // 奖项等级：国家级、省市级等
  date: string;
  certificateNo?: string; // 证书编号
  verifyUrl?: string; // 查询链接
};
