/**
 * 构建图标脚本
 * 将 SVG 文件预处理并打包为 JS 对象
 *
 * 运行方式：node scripts/build-icons.js
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SVG_DIR = path.resolve(__dirname, '../src/assets/svgs');
const OUTPUT_FILE = path.resolve(__dirname, '../src/components/General/i-icon/icons.generated.ts');

/**
 * 预处理 SVG 内容
 * - 移除换行和多余空格
 * - 移除 XML 声明
 * - 标准化尺寸为 1em（可通过 fontSize 控制）
 * @param {string} content
 * @returns {string}
 */
function processSvg(content) {
  return content
    // 移除 XML 声明
    .replace(/<\?xml[^>]*\?>/g, '')
    // 移除换行和多余空格
    .replace(/\n/g, '')
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    // 标准化尺寸 - 只替换 <svg> 标签中的 width 和 height
    .replace(/(<svg[^>]*)\swidth="[^"]*"/g, '$1 width="1em"')
    .replace(/(<svg[^>]*)\sheight="[^"]*"/g, '$1 height="1em"')
    .trim();
}

function main() {
  if (!fs.existsSync(SVG_DIR)) {
     console.error(`❌ SVG Directory not found: ${SVG_DIR}`);
     process.exit(1);
  }

  const files = fs.readdirSync(SVG_DIR).filter((f) => f.endsWith('.svg'));

  const icons = {};
  const iconNames = [];
  const duplicates = [];

  for (const file of files) {
    // 保留原始文件名（不含扩展名），不做 camelCase 转换
    const iconName = path.basename(file, '.svg');
    const content = fs.readFileSync(path.join(SVG_DIR, file), 'utf-8');
    const processed = processSvg(content);

    // 检查重复
    if (icons[iconName]) {
      duplicates.push(iconName);
      console.warn(`⚠️  Duplicate icon name: ${iconName}`);
      continue;
    }

    icons[iconName] = processed;
    iconNames.push(iconName);
  }

  // 按字母顺序排序
  iconNames.sort();

  if (duplicates.length > 0) {
    console.warn(`⚠️  Found ${duplicates.length} duplicate icon names, they were skipped.`);
  }

  // 生成 TypeScript 文件 (内容依然是 TS 格式，因为项目是 TS 的)
  const output = `/**
 * 此文件由 scripts/build-icons.js 自动生成
 * 请勿手动修改
 *
 * 生成时间: ${new Date().toISOString()}
 * 图标数量: ${iconNames.length}
 */

/** 所有可用的图标名称 */
export type IconName =
${iconNames.map((name) => `  | '${name}'`).join('\n')};

/** 图标 SVG 内容映射 */
export const icons: Record<IconName, string> = ${JSON.stringify(
    Object.fromEntries(iconNames.map((name) => [name, icons[name]])),
    null,
    2
  )};

/** 所有可用的图标名称列表 */
export const iconNames: IconName[] = ${JSON.stringify(iconNames, null, 2)};
`;

  fs.writeFileSync(OUTPUT_FILE, output, 'utf-8');

  console.log(`✅ Generated ${iconNames.length} icons to ${OUTPUT_FILE}`);
  // console.log(`📦 Icons: ${iconNames.join(', ')}`);
}

main();
