/**
 * 个人基本信息配置
 */

export const personalConfig = {
    // ==================== 基本信息 ====================
    name: "Alkaid",
    fullName: {
        en: "Yi Yuan",
        zh: "袁廙",
    },
    alternativeNames: ["Alkaid", "Yi Yuan", "袁廙"],

    // ==================== 联系方式 ====================
    contact: {
        email: "AlkaidMegrez@outlook.com",
        university: {
            en: "Chongqing Normal University",
            zh: "重庆师范大学",
        },
        location: {
            en: "Chongqing, China",
            zh: "中国重庆",
        },
        personality: "ENFP",
    },

    // ==================== 社交链接 ====================
    social: {
        github: {
            url: "https://github.com",
            username: "Snuffel233", // 填入你的 GitHub 用户名，如 "octocat"
            show: true,
            showHeatmap: true, // 是否在左侧栏显示 GitHub 热力图
        },
        orcid: {
            url: "https://orcid.org/0009-0008-8909-1004",
            show: true,
        },
        linkedin: {
            url: "https://linkedin.com/in/yourprofile",
            show: false,
        },
        twitter: {
            url: "https://twitter.com/yourhandle",
            show: false,
        },
        email: {
            url: "mailto:AlkaidMegrez@outlook.com",
            show: false,
        },
        scholar: {
            url: "https://scholar.google.com/citations?view_op=list_works&hl=zh-CN&user=bAh2vJoAAAAJ",
            show: true,
        },
        researchgate: {
            url: "https://www.researchgate.net/profile/Yuan-Yi-19?ev=hdr_xprf",
            show: true,
        },
        resume: {
            url: "/resume.pdf",
            show: false,
        },
    },

    // ==================== 头像设置 ====================
    avatar: {
        src: "/avatar.jpg",
        fallback: "YY",
        alignment: {
            mobile: "left",
            desktop: "center",
        },
    },

    // ==================== Bio 简介 ====================
    bio: {
        en: "I'm a student majoring in Intelligence Science and Technology at Chongqing Normal University. My research focuses on privacy protection in machine learning algorithms, machine learning optimization algorithms, and nonlinear dynamics. As an ENFP, I'm passionate about exploring new ideas and technologies, and I enjoy collaborating with others to solve challenging problems. I believe in continuous learning and am always eager to take on new challenges.",
        zh: "我是重庆师范大学智能科学与技术专业的学生。我的研究方向包括机器学习算法中的隐私保护、机器学习优化算法和非线性动力学。作为一个 ENFP，我热衷于探索新想法和新技术，喜欢与他人合作解决具有挑战性的问题。我相信持续学习的力量，并始终渴望迎接新的挑战。",
    },
};
