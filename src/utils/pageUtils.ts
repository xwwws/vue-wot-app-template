export const setPageTitle = (title: string) => {
  uni.setNavigationBarTitle({ title });
};

/**
 * 获取页面路由参数
 */
export const getPageParam = () => {
  const pages = getCurrentPages();
  const currentPage: any = pages[pages.length - 1];
  const options = currentPage.$page?.options || {};
  const params = currentPage.$page?.params || {};
  return { ...options, ...params };
};
