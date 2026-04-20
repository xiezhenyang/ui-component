/**
 * SVG文件重命名脚本
 * 将 SVG 文件名转换为短横杠分隔的命名格式（kebab-case）
 * 
 * 运行方式：node scripts/rename-svg-files.js
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SVG_DIR = path.resolve(__dirname, '../src/assets/svgs');

/**
 * 将字符串转换为 kebab-case 格式
 * 例如：
 * - "Accounts and Security" -> "accounts-and-security"
 * - "ArrowRightUp" -> "arrow-right-up"
 * - "DotsThree VerticalBold" -> "dots-three-vertical-bold"
 * - "flagNew Zealand" -> "flag-new-zealand"
 * @param {string} str
 * @returns {string}
 */
function toKebabCase(str) {
  return str
    // 处理空格和下划线
    .replace(/[\s_]+/g, '-')
    // 在大写字母前插入短横杠（但不在开头）
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    // 处理连续大写字母（如 "ID" -> "i-d"）
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    // 转换为小写
    .toLowerCase()
    // 移除多余的短横杠
    .replace(/-+/g, '-')
    // 移除开头和结尾的短横杠
    .replace(/^-+|-+$/g, '');
}

function main() {
  if (!fs.existsSync(SVG_DIR)) {
    console.error(`❌ SVG Directory not found: ${SVG_DIR}`);
    process.exit(1);
  }

  const files = fs.readdirSync(SVG_DIR).filter((f) => f.endsWith('.svg'));
  
  console.log(`📁 Found ${files.length} SVG files in ${SVG_DIR}\n`);

  let renamedCount = 0;
  let skippedCount = 0;
  let deletedCount = 0;
  const renamedFiles = [];

  for (const file of files) {
    const oldName = path.basename(file, '.svg');
    const newName = toKebabCase(oldName);

    // 如果文件名已经符合 kebab-case 格式，跳过
    if (oldName === newName) {
      skippedCount++;
      continue;
    }

    const oldPath = path.join(SVG_DIR, file);
    const newPath = path.join(SVG_DIR, `${newName}.svg`);

    // 检查目标文件是否已存在
    // 在 Windows 等不区分大小写的系统上，如果新旧文件名只有大小写差异，fs.existsSync 会返回 true
    if (fs.existsSync(newPath) && oldName.toLowerCase() !== newName.toLowerCase()) {
      try {
        fs.unlinkSync(newPath); // 删除已存在的第一个文件
        deletedCount++;
        console.log(`🗑️  Existing file deleted to allow override: ${newName}.svg`);
        // 这里不 continue，让后面的 fs.renameSync 执行，从而保留第二个文件并重命名
      } catch (error) {
        console.error(`❌ Failed to delete existing file ${newName}.svg:`, error.message);
        skippedCount++;
        continue;
      }
    }

    try {
      fs.renameSync(oldPath, newPath);
      renamedFiles.push({ old: file, new: `${newName}.svg` });
      renamedCount++;
      console.log(`✅ ${file} -> ${newName}.svg`);
    } catch (error) {
      console.error(`❌ Failed to rename ${file}:`, error.message);
    }
  }

  console.log(`\n📊 Summary:`);
  console.log(`   Total files: ${files.length}`);
  console.log(`   Renamed: ${renamedCount}`);
  console.log(`   Deleted (Duplicates): ${deletedCount}`);
  console.log(`   Skipped: ${skippedCount}`);

  if (renamedCount > 0 || deletedCount > 0) {
    if (renamedCount > 0) console.log(`\n✅ Successfully renamed ${renamedCount} files!`);
    if (deletedCount > 0) console.log(`🗑️  Successfully deleted ${deletedCount} duplicate files!`);
    console.log(`\n💡 Tip: You may need to update icon references in your code.`);
  } else {
    console.log(`\n✨ All files are already in kebab-case format!`);
  }
}

main();
