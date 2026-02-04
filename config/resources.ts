/**
 * 资源分享配置
 */

import { Resource } from "@/interfaces/resource";

export const resourcesConfig = {
    enabled: true,
    data: [
        {
            id: "test-resource-1",
            title: {
                en: "Test Resource Title",
                zh: "测试资源标题",
            },
            description: {
                en: "This is a description of the test resource.",
                zh: "这是测试资源的描述。",
            },
            type: "pdf",
            url: "/resources/test.pdf",
        },
    ] as Resource[],
};
