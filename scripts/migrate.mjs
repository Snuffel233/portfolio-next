import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import inquirer from 'inquirer';
import pinyin from 'pinyin';

// 配置
const CONFIG = {
    postsDir: path.join(process.cwd(), '_posts'),
    publicAssetsDir: path.join(process.cwd(), 'public', 'assets'),
    extensions: ['.md', '.markdown']
};

// 工具函数：生成拼音 Slug
function getPinyinSlug(text) {
    return pinyin.default(text, {
        style: pinyin.STYLE_NORMAL, // 普通风格，不带声调
        heteronym: false
    })
        .flat()
        .join('-')
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, '-') // 替换非法字符
        .replace(/-+/g, '-')         // 合并连续连字符
        .replace(/^-|-$/g, '');      // 去除首尾连字符
}

// 工具函数：确保目录存在
function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

// 工具函数：复制文件
function copyFile(src, dest) {
    ensureDir(path.dirname(dest));
    fs.copyFileSync(src, dest);
}

// 处理单个文件的逻辑
// 处理单个文件的逻辑
async function processFile(filePath, globalConfig) {
    console.log(`\n📄 Processing: ${filePath}`);

    let fileContent = fs.readFileSync(filePath, 'utf8');
    let { data: frontmatter, content } = matter(fileContent);
    const filename = path.basename(filePath, path.extname(filePath));

    // 1. 自动提取标题 (如果 frontmatter 没有标题)
    let title = frontmatter.title;
    if (!title) {
        const titleMatch = content.match(/^#\s+(.+)$/m);
        if (titleMatch) {
            title = titleMatch[1].trim();
            // 从内容中移除标题行，避免重复
            content = content.replace(/^#\s+.+$/m, '').trim();
        } else {
            title = filename;
        }
    }

    // 2. 自动提取首图作为 ogImage
    let ogImageUrl = frontmatter.ogImage?.url || '';
    if (!ogImageUrl) {
        const imgMatch = content.match(/!\[.*?\]\((.*?)\)/);
        if (imgMatch) {
            // 暂时只记录原始引用，后续会统一处理路径
            ogImageUrl = imgMatch[1];
        }
    }

    // 3. 交互式询问信息
    const answers = await inquirer.prompt([
        {
            type: 'input',
            name: 'title',
            message: 'Confirm Title:',
            default: title
        },
        {
            type: 'input',
            name: 'slug',
            message: 'Confirm Slug (auto-pinyin):',
            default: () => {
                // 如果已有 slug 且不是文件名，则保留；否则生成拼音
                if (frontmatter.slug && frontmatter.slug !== filename) return frontmatter.slug;
                return getPinyinSlug(title);
            }
        },
        {
            type: 'input',
            name: 'category',
            message: 'Category:',
            default: frontmatter.category || '未分类'
        },
        {
            type: 'input',
            name: 'tags',
            message: 'Tags (comma separated):',
            default: Array.isArray(frontmatter.tags) ? frontmatter.tags.join(', ') : 'Tech'
        },
        {
            type: 'input',
            name: 'excerpt',
            message: 'Excerpt:',
            default: frontmatter.excerpt || content.slice(0, 100).replace(/[\r\n]/g, ' ') + '...'
        }
    ]);

    const slug = answers.slug;
    const assetDirName = slug;
    const destAssetDir = path.join(CONFIG.publicAssetsDir, 'images', assetDirName);

    // 4. 处理内容中的图片/资源链接
    let assetsFound = 0;
    let finalOgImage = '';

    // 匹配 ![]() 和 []()
    const linkRegex = /(!?\[.*?\])\((.*?)\)/g;

    content = content.replace(linkRegex, (match, prefix, url) => {
        if (url.startsWith('http') || url.startsWith('#') || url.startsWith('mailto:')) {
            return match;
        }

        try {
            let cleanUrl = url.trim();
            // 尝试解析资源路径
            let assetPath = path.resolve(path.dirname(filePath), cleanUrl);

            // 1. 尝试直接使用完整路径（处理带空格的文件名）
            if (!fs.existsSync(assetPath)) {
                assetPath = path.join(path.dirname(filePath), path.basename(cleanUrl));
            }

            // 2. 如果找不到，尝试分割掉可能的 Title (处理 ![alt](url "title") 的情况)
            if (!fs.existsSync(assetPath)) {
                const urlPart = url.split(/\s+/)[0]; // Split by whitespace
                if (urlPart !== cleanUrl) {
                    cleanUrl = urlPart;
                    assetPath = path.resolve(path.dirname(filePath), cleanUrl);
                    if (!fs.existsSync(assetPath)) {
                        assetPath = path.join(path.dirname(filePath), path.basename(cleanUrl));
                    }
                }
            }

            if (fs.existsSync(assetPath)) {
                const assetFilename = path.basename(assetPath);
                const destAssetPath = path.join(destAssetDir, assetFilename);

                copyFile(assetPath, destAssetPath);
                assetsFound++;

                // 记录转换后的新路径
                const newPath = `/assets/images/${assetDirName}/${assetFilename}`;

                // 如果这个是首图（即最初提取的 ogImageUrl），则更新 ogImage
                if (cleanUrl === ogImageUrl) {
                    finalOgImage = newPath;
                }

                return `${prefix}(${newPath})`;
            } else {
                console.warn(`    ⚠️  Warning: Asset not found: ${cleanUrl}`);
                return match;
            }
        } catch (e) {
            return match;
        }
    });

    // 5. 构建新的 Frontmatter
    const newFrontmatter = {
        title: answers.title,
        excerpt: answers.excerpt,
        category: answers.category,
        tags: answers.tags.split(',').map(t => t.trim()).filter(Boolean),
        date: frontmatter.date || new Date().toISOString(),
        author: {
            name: frontmatter.author?.name || globalConfig.authorName,
            picture: frontmatter.author?.picture || globalConfig.authorPicture
        },
        ogImage: {
            url: finalOgImage || ''
        }
    };

    // 6. 写入文件
    const destPath = path.join(CONFIG.postsDir, `${slug}.md`);
    const newFileContent = matter.stringify(content, newFrontmatter);

    ensureDir(path.dirname(destPath));
    fs.writeFileSync(destPath, newFileContent);

    console.log(`  ✅ Saved to: _posts/${slug}.md`);
    if (assetsFound > 0) {
        console.log(`  ✅ Moved ${assetsFound} assets to: public/assets/images/${assetDirName}/`);
    }
}

// 递归遍历目录
async function walkDir(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
            // 忽略 .git, node_modules, .assets 等
            if (!file.startsWith('.') && file !== 'node_modules') {
                await walkDir(filePath, fileList);
            }
        } else {
            if (CONFIG.extensions.includes(path.extname(filePath).toLowerCase())) {
                fileList.push(filePath);
            }
        }
    }
    return fileList;
}

// 主函数
async function main() {
    const args = process.argv.slice(2);
    const sourcePath = args[0];

    if (!sourcePath) {
        console.log('Please provide a source path.');
        console.log('Usage: node scripts/migrate.mjs <path-to-md-file-or-folder>');
        return;
    }

    if (!fs.existsSync(sourcePath)) {
        console.error('Source path does not exist.');
        return;
    }

    let filesToProcess = [];
    if (fs.statSync(sourcePath).isDirectory()) {
        await walkDir(sourcePath, filesToProcess);
    } else {
        filesToProcess.push(sourcePath);
    }

    console.log(`Found ${filesToProcess.length} markdown file(s).`);

    const globalConfig = await inquirer.prompt([
        {
            type: 'input',
            name: 'authorName',
            message: 'Default Author Name:',
            default: 'Alkaid'
        },
        {
            type: 'input',
            name: 'authorPicture',
            message: 'Default Author Picture:',
            default: '/avatar.jpg'
        }
    ]);

    for (const file of filesToProcess) {
        await processFile(file, globalConfig);
    }

    console.log('\n🎉 All done!');
}

main().catch(console.error);
