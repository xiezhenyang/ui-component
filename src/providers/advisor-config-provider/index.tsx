import React, { ComponentProps, useMemo } from 'react';
import { ConfigProvider as AntdConfigProvider } from 'antd';
import merge from 'lodash/merge';
import { getCssVars } from '@/utils';

type AntdConfigProviderProps = ComponentProps<typeof AntdConfigProvider>;
type ThemeConfig = AntdConfigProviderProps['theme'];

export interface AdvisorConfigProvider extends AntdConfigProviderProps {
  children?: React.ReactNode;
  /** CSS 变量对象（可选），如果不传则自动获取 */
  cssVar?: Record<string, string>;
}

const AdvisorConfigProvider: React.FC<AdvisorConfigProvider> = ({
  children,
  theme,
  cssVar: customCssVar,
  ...restProps
}) => {
  // 获取 CSS 变量：如果传入则使用传入的，否则自动获取
  const cssVar = useMemo(() => {
    if (customCssVar) {
      return customCssVar;
    }

    // 先尝试从 body 获取（很多项目的主题类应用在 body 上）
    const bodyVars = getCssVars(undefined, document.body) as Record<
      string,
      string
    >;

    // 如果 body 上有主题变量，使用 body 的
    if (bodyVars['--schemes-primary-primary']) {
      return bodyVars;
    }

    // 否则从 document.documentElement 获取
    return getCssVars() as Record<string, string>;
  }, [customCssVar]);

  // console.log('AdvisorConfigProvider cssVar', cssVar);
  const baseTheme: ThemeConfig = useMemo(
    () => ({
      token: {
        colorPrimary: cssVar['--schemes-primary-primary'],
        colorError: cssVar['--schemes-error-error'],
        colorTextPlaceholder: cssVar['--schemes-neutral-neutral-5'],
      },
      components: {
        Input: {
          activeBorderColor: cssVar['--schemes-primary-primary'],
        },
        Select: {
          optionSelectedBg: cssVar['--schemes-neutral-neutral-2'],
        },
        Table: {
          rowHoverBg: cssVar['--schemes-neutral-neutral-2'],
          rowSelectedBg: cssVar['--schemes-primary-primary-1'],
          rowSelectedHoverBg: cssVar['--schemes-primary-primary-2'],
        },
      },
    }),
    [cssVar],
  );

  const mergedTheme = useMemo(
    () => merge({}, baseTheme, theme),
    [baseTheme, theme],
  );

  return (
    <AntdConfigProvider theme={mergedTheme} {...restProps}>
      {children}
    </AntdConfigProvider>
  );
};

export default AdvisorConfigProvider;
