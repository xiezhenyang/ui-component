import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import dts from 'vite-plugin-dts';
import libCss from 'vite-plugin-libcss';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import { execSync } from 'child_process';

export default defineConfig(({ mode }) => {
  const isDocBuild = process.env.BUILD_DOC === 'true';
  const env = loadEnv(mode, process.cwd(), '');

  // 只暴露以 VITE_ 开头的环境变量，避免暴露敏感信息
  const viteEnv: Record<string, string> = {};
  Object.keys(env).forEach(key => {
    if (key.startsWith('VITE_')) {
      viteEnv[key] = env[key];
    }
  });
  return {
    base: env.VITE_PUBLIC_PATH || '/',
    server: {
      host: true,
      port: 5176,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    plugins: [
      libCss(),
      react({
        // 使用 automatic JSX 运行时 (React 17+ 推荐)
        // 这样可以避免多个 React 实例导致的 hooks 问题
        jsxRuntime: 'automatic',
      }),
      !isDocBuild &&
        dts({
          insertTypesEntry: true,
          copyDtsFiles: true,
          outDir: './dist', // 确保类型文件输出到dist目录
          include: ['src/', 'global.d.ts'], // 包含 src 目录和全局类型声明
          exclude: ['src/App.tsx', 'src/main.tsx', 'src/**/examples.tsx'], // 排除开发入口和示例文件
          tsconfigPath: './tsconfig.json',
        }),
      // 添加静态文件复制插件
      viteStaticCopy({
        targets: [
          {
            src: 'src/themes/*.less', // 源文件路径，复制所有 .less 文件
            dest: 'themes', // 目标文件夹，相对于 dist 目录
          },
          {
            src: 'src/styles/*.less', // 新增: 复制 styles 文件夹下的 .less 文件
            dest: 'styles', // 目标文件夹，相对于 dist 目录
          },
        ],
      }),
      {
        name: 'watch-icons',
        configureServer(server) {
          const svgDir = path.resolve(__dirname, 'src/assets/svgs');
          server.watcher.add(svgDir);
          server.watcher.on('all', (event, filePath) => {
            if (filePath.startsWith(svgDir) && filePath.endsWith('.svg')) {
              console.log(`[watch-icons] SVG file ${event}: ${filePath}`);
              try {
                execSync('npm run build:icons', { stdio: 'inherit' });
              } catch (error) {
                console.error('[watch-icons] Build failed:', error);
              }
            }
          });
        },
      },
    ].filter(Boolean),
    build: isDocBuild
      ? {
          outDir: 'dist-doc',
          rollupOptions: {
            input: {
              main: path.resolve(__dirname, 'index.html'),
            },
            output: {
              assetFileNames: assetInfo => {
                // 将图片资源复制到 assets 目录
                if (
                  assetInfo.name &&
                  /\.(png|jpe?g|gif|svg|webp)$/i.test(assetInfo.name)
                ) {
                  return 'assets/[name].[ext]';
                }
                return '[name].[ext]';
              },
            },
          },
        }
      : {
          lib: {
            entry: path.resolve(__dirname, 'src/index.ts'),
            name: 'investment-fe-ui',
            fileName: format => `investment-fe-ui.${format}.js`,
          },
          rollupOptions: {
            external: [
              'react',
              'react-dom',
              'antd',
              '@ant-design/icons',
              'lodash',
            ], // 外部依赖 (不打包的依赖)
            output: {
              globals: {
                react: 'React',
                'react-dom': 'ReactDOM',
                antd: 'antd',
                '@ant-design/icons': 'icons',
                lodash: '_',
              },
              assetFileNames: assetInfo => {
                // 将图片资源复制到 assets 目录
                if (
                  assetInfo.name &&
                  /\.(png|jpe?g|gif|svg|webp)$/i.test(assetInfo.name)
                ) {
                  return 'assets/[name].[ext]';
                }
                return '[name].[ext]';
              },
            },
          },
        },
    // 只暴露 VITE_ 开头的环境变量
    define: {
      'process.env': viteEnv,
    },
  };
});
