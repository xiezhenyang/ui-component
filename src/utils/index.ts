import dayjs from 'dayjs';

/**
 * 目录
 * 金额格式化函数：formatAmount
 * 公共日期格式化变量：COMMON_DATE_FORMAT
 * 时间格式化函数：formatDate
 * 通过URL下载文件：downloadFileByUrl
 * 下载二进制文件：downloadBinaryFile
 * 提取文件名和后缀名：getFileNameParts
 * 生成随机字符串：generateRandomString
 * 格式化文件大小：formatFileSize
 * 获取URL参数：getUrlParam
 * 设置URL参数：setUrlParams
 * 删除URL参数：deleteUrlParams
 * 手机号脱敏：maskPhone
 * 身份证脱敏：maskIdCard
 * 复制文本到剪贴板：copyToClipboard
 * 获取CSS变量：getCssVars
 */

/**
 * 金额格式化函数
 * @param amount 金额数值
 * @param precision 小数精度，默认2位
 * @returns 格式化后的金额字符串，带千分位分隔符
 * @example
 * formatAmount(1234567.89) // "1,234,567.89"
 * formatAmount(1234567.89, 0) // "1,234,568"
 * formatAmount(1234567.89, 3) // "1,234,567.890"
 */
export function formatAmount(amount: number, precision: number = 2): string {
  try {
    if (amount == null || isNaN(amount)) {
      return '0';
    }

    const safePrecision = Math.max(0, Math.floor(precision ?? 2));

    // 四舍五入到指定精度
    const fixedAmount = amount.toFixed(safePrecision);

    // 分离整数和小数部分
    const [integerPart, decimalPart] = fixedAmount.split('.');

    // 添加千分位分隔符
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    // 组合整数和小数部分
    if (safePrecision === 0) {
      return formattedInteger;
    }

    return `${formattedInteger}.${decimalPart}`;
  } catch {
    return '0';
  }
}

/**
 * 公共日期格式化变量：如：14 Jan 2026,12:00 AM
 */
export const COMMON_DATE_FORMAT = 'DD MMM YYYY, h:mm A';
export const COMMON_DATE_FORMAT_WITHOUT_TIME = 'DD MMM YYYY';
export const COMMON_TIME_FORMAT = 'h:mm A';
export const COMMON_TIME_FORMAT_WITHOUT_SECONDS = 'h:mm';

/**
 * 预定义的日期格式类型
 */
export type CommonDateFormat =
  | typeof COMMON_DATE_FORMAT
  | typeof COMMON_DATE_FORMAT_WITHOUT_TIME
  | typeof COMMON_TIME_FORMAT
  | typeof COMMON_TIME_FORMAT_WITHOUT_SECONDS;

/**
 * 时间格式化函数
 * @param date 日期对象、时间戳或日期字符串
 * @param format 格式化模板，支持预定义格式或自定义字符串，默认使用 COMMON_DATE_FORMAT
 * @returns 格式化后的时间字符串
 * @example
 * formatDate(new Date()) // "21 Jan 2026, 5:12 PM"
 * formatDate(1737450720000) // "21 Jan 2026, 5:12 PM"
 * formatDate('2026-01-21', 'YYYY-MM-DD') // "2026-01-21"
 * formatDate(new Date(), 'YYYY年MM月DD日 HH:mm:ss') // "2026年01月21日 17:12:00"
 */
export function formatDate(
  date: Date | number | string,
  format: CommonDateFormat | (string & {}) = COMMON_DATE_FORMAT,
): string {
  try {
    if (date == null) return '';
    const result = dayjs(date).format(format ?? COMMON_DATE_FORMAT);
    return result === 'Invalid Date' ? '' : result;
  } catch {
    return '';
  }
}

/**
 * 通过URL下载文件（新窗口打开）
 * @param url 文件URL地址
 * @param filename 自定义文件名（可选），不传则从URL中提取
 * @example
 * downloadFileByUrl('https://example.com/file.pdf', 'report.pdf')
 * downloadFileByUrl('https://example.com/file.pdf') // 使用URL中的文件名
 */
export function downloadFileByUrl(url: string, filename?: string): void {
  if (!url) {
    console.error('文件下载失败：url 不能为空');
    return;
  }
  try {
    // 对 URL 做处理，尝试让浏览器识别文件名
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';

    // 尝试设置 download 属性（部分浏览器跨域可能无效）
    link.download = filename || '';

    // 模拟点击
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error('文件下载失败', err);
    // fallback：直接打开新窗口
    window.open(url, '_blank');
  }
}

/**
 * 下载二进制文件（当前页面直接下载）
 * @param blob 二进制数据（Blob对象）
 * @param filename 文件名
 * @example
 * const blob = new Blob([data], { type: 'application/pdf' });
 * downloadBinaryFile(blob, 'document.pdf');
 */
export function downloadBinaryFile(blob: Blob, filename: string): void {
  if (!blob) {
    console.error('下载失败：blob 不能为空');
    return;
  }
  let url: string | undefined;
  try {
    url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || 'download';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // 释放URL对象
    setTimeout(() => {
      URL.revokeObjectURL(url!);
    }, 100);
  } catch (err) {
    console.error('下载二进制文件失败', err);
    if (url) URL.revokeObjectURL(url);
  }
}

/**
 * 提取文件名和后缀名的工具函数
 * @param fileName 文件名
 * @returns { name: 文件名（不含后缀）, extension: 后缀名（含点号） }
 * @example
 * getFileNameParts('document.pdf') // { name: 'document', extension: '.pdf' }
 * getFileNameParts('archive.tar.gz') // { name: 'archive.tar', extension: '.gz' }
 * getFileNameParts('noextension') // { name: 'noextension', extension: '' }
 * getFileNameParts('') // { name: '', extension: '' }
 */
export const getFileNameParts = (fileName: string) => {
  // 处理空字符串或非法输入
  if (!fileName || typeof fileName !== 'string') {
    return { name: '', extension: '' };
  }

  // 去除首尾空格
  const trimmedFileName = fileName.trim();

  if (!trimmedFileName) {
    return { name: '', extension: '' };
  }

  // 查找最后一个点的位置
  const lastDotIndex = trimmedFileName.lastIndexOf('.');

  // 没有后缀名，或者点在开头（如 .gitignore）
  if (lastDotIndex === -1 || lastDotIndex === 0) {
    return { name: trimmedFileName, extension: '' };
  }

  return {
    name: trimmedFileName.substring(0, lastDotIndex),
    extension: trimmedFileName.substring(lastDotIndex),
  };
};

/**
 * 生成随机字符串
 * @param length 长度，默认16
 * @returns 随机字符串
 * @example
 * generateRandomString(8) // "a7f3k9m2"
 */
export function generateRandomString(length: number = 16): string {
  try {
    const safeLength = Math.max(1, Math.floor(length ?? 16));
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < safeLength; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  } catch {
    return '';
  }
}

/**
 * 格式化文件大小
 * @param bytes 字节数
 * @param decimals 小数位数，默认2
 * @returns 格式化后的文件大小
 * @example
 * formatFileSize(1024) // "1.00 KB"
 * formatFileSize(1234567) // "1.18 MB"
 */
export function formatFileSize(bytes: number, decimals: number = 2): string {
  if (bytes == null || isNaN(bytes)) return '0 Bytes';
  if (bytes === 0) return '0 Bytes';
  if (bytes < 0) return '无效大小';

  try {
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
    const safeDecimals = Math.max(0, Math.floor(decimals ?? 2));
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      parseFloat((bytes / Math.pow(k, i)).toFixed(safeDecimals)) +
      ' ' +
      sizes[i]
    );
  } catch {
    return '0 Bytes';
  }
}

/**
 * 获取URL参数
 * @param name 参数名
 * @param url 可选，默认为当前URL
 * @returns 参数值
 * @example
 * getUrlParam('id') // "123"
 * getUrlParam('name', 'https://example.com?name=test') // "test"
 */
export function getUrlParam(name: string, url?: string): string | null {
  if (!name) return null;
  try {
    const targetUrl = url || window.location.href;
    const urlObj = new URL(targetUrl);
    return urlObj.searchParams.get(name);
  } catch (err) {
    console.error('获取URL参数失败', err);
    return null;
  }
}

/**
 * 设置URL参数
 * @param params 参数对象
 * @param replace 是否替换历史记录，默认false
 * @example
 * setUrlParams({ id: '123', name: 'test' })
 * setUrlParams({ page: '2' }, true) // 替换当前历史
 */
export function setUrlParams(
  params: Record<string, string>,
  replace: boolean = false,
): void {
  if (!params || typeof params !== 'object') return;
  try {
    const url = new URL(window.location.href);
    Object.keys(params).forEach(key => {
      if (key != null && params[key] != null) {
        url.searchParams.set(key, params[key]);
      }
    });
    if (replace) {
      window.history.replaceState({}, '', url.toString());
    } else {
      window.history.pushState({}, '', url.toString());
    }
  } catch (err) {
    console.error('设置URL参数失败', err);
  }
}

/**
 * 删除URL参数
 * @param names 要删除的参数名数组
 * @param replace 是否替换历史记录，默认false
 * @example
 * deleteUrlParams(['id', 'name'])
 */
export function deleteUrlParams(
  names: string[],
  replace: boolean = false,
): void {
  if (!Array.isArray(names) || names.length === 0) return;
  try {
    const url = new URL(window.location.href);
    names.forEach(name => {
      if (name) url.searchParams.delete(name);
    });
    if (replace) {
      window.history.replaceState({}, '', url.toString());
    } else {
      window.history.pushState({}, '', url.toString());
    }
  } catch (err) {
    console.error('删除URL参数失败', err);
  }
}

/** 脱敏范围选项：保留前几位、后几位，中间用 * 替代 */
export interface MaskRangeOptions {
  /** 保留前几位，默认手机号 3、身份证 6 */
  prefixLength?: number;
  /** 保留后几位，默认手机号 4、身份证 4 */
  suffixLength?: number;
}

/**
 * 按保留前/后位数对字符串脱敏，中间用 * 替代
 * @param str 原始字符串
 * @param defaultPrefix 未传 options 时保留的前缀长度
 * @param defaultSuffix 未传 options 时保留的后缀长度
 * @param options 可选，显式指定 prefixLength、suffixLength
 * @returns 脱敏后的字符串：前 prefix 位 + 中间若干 * + 后 suffix 位；若前缀与后缀区间重叠则退化为 前缀 + **** + 剩余
 */
function maskByRange(
  str: string,
  defaultPrefix: number,
  defaultSuffix: number,
  options?: MaskRangeOptions,
): string {
  if (!str) return '';
  try {
    const prefixLen = options?.prefixLength ?? defaultPrefix;
    const suffixLen = options?.suffixLength ?? defaultSuffix;
    const startPart = str.slice(0, prefixLen);
    const middleEnd = str.length - suffixLen;
    if (middleEnd <= prefixLen) {
      const rest = str.slice(prefixLen);
      return rest ? `${startPart}****${rest}` : `${startPart}****`;
    }
    const middlePart = str.slice(prefixLen, middleEnd);
    const endPart = str.slice(-suffixLen);
    return `${startPart}${'*'.repeat(middlePart.length)}${endPart}`;
  } catch {
    return str;
  }
}

/**
 * 手机号脱敏
 * @param phone 手机号
 * @param options 可选，脱敏范围：prefixLength 保留前几位、suffixLength 保留后几位，未传则默认前 3 后 4
 * @returns 脱敏后的手机号
 * @example
 * maskPhone('13812345678') // "138****5678"
 * maskPhone('13812345678', { prefixLength: 3, suffixLength: 3 }) // "138*****678"
 */
export function maskPhone(phone: string, options?: MaskRangeOptions): string {
  if (!phone || typeof phone !== 'string') return '';
  return maskByRange(phone, 3, 4, options);
}

/**
 * 身份证脱敏
 * @param idCard 身份证号
 * @param options 可选，脱敏范围：prefixLength 保留前几位、suffixLength 保留后几位，未传则默认前 6 后 4
 * @returns 脱敏后的身份证号
 * @example
 * maskIdCard('110101199001011234') // "110101********1234"
 * maskIdCard('110101199001011234', { prefixLength: 3, suffixLength: 3 }) // "110***********234"
 */
export function maskIdCard(idCard: string, options?: MaskRangeOptions): string {
  if (!idCard || typeof idCard !== 'string') return '';
  return maskByRange(idCard, 6, 4, options);
}

/**
 * 复制文本到剪贴板
 * @param text 要复制的文本
 * @returns 是否成功
 * @example
 * copyToClipboard('hello world')
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const success = document.execCommand('copy');
    document.body.removeChild(textarea);
    return success;
  } catch (err) {
    console.error('复制失败:', err);
    return false;
  }
}

/**
 * 获取CSS变量
 * @param varName 可选，指定要获取的CSS变量名（建议带--前缀，兼容不带前缀）
 * @param element 可选，指定要获取CSS变量的元素，默认为document.documentElement（:root）
 * @returns 如果指定了varName，返回该变量的值；否则返回所有CSS变量的键值对对象（key带--前缀）
 * @example
 * // 获取单个CSS变量（推荐使用带--前缀的方式）
 * getCssVars('--primary-color') // "#1890ff"
 * getCssVars('--text-color') // "#333"
 *
 * // 获取所有CSS变量（返回的key都带--前缀）
 * getCssVars() // { "--primary-color": "#1890ff", "--text-color": "#333", ... }
 *
 * // 获取指定元素的CSS变量
 * const element = document.querySelector('.my-element');
 * getCssVars('--custom-color', element)
 */
export function getCssVars(
  varName?: string,
  element: HTMLElement = document.documentElement,
): string | Record<string, string> {
  try {
    const target = element ?? document.documentElement;
    if (!target) return varName ? '' : {};
    const computedStyle = getComputedStyle(target);

    // 如果指定了变量名，返回该变量的值
    if (varName) {
      // 自动处理 -- 前缀（兼容不带前缀的情况）
      const normalizedVarName = varName.startsWith('--')
        ? varName
        : `--${varName}`;
      return computedStyle.getPropertyValue(normalizedVarName).trim();
    }

    // 否则返回所有CSS变量
    const cssVars: Record<string, string> = {};

    // 遍历所有样式属性
    for (let i = 0; i < computedStyle.length; i++) {
      const propName = computedStyle[i];
      // 只获取CSS变量（以--开头的属性）
      if (propName.startsWith('--')) {
        const value = computedStyle.getPropertyValue(propName).trim();
        // 保留 -- 前缀，统一格式
        cssVars[propName] = value;
      }
    }

    return cssVars;
  } catch (err) {
    console.error('获取CSS变量失败', err);
    return varName ? '' : {};
  }
}
