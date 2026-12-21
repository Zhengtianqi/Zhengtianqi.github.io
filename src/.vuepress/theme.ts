import { hopeTheme } from "vuepress-theme-hope";

import navbar from "./navbar.js";
import sidebar from "./sidebar.js";

export default hopeTheme({
  // 关闭页面底部编辑链接、贡献者、更新时间
  editLink: false,
  contributors: false,
  lastUpdated: false,
  // 上下页翻页按钮（你之前加的）
  prevLink: false,
  nextLink: false,

  hostname: "https://zhengtianqi.github.io",

  author: {
    name: "郑天祺",
    url: "https://zhengtianqi.github.io",
  },

  logo: "/logo.svg",

  repo: "vuepress-theme-hope/vuepress-theme-hope",

  docsDir: "src",

  // 导航栏
  navbar,

  // 侧边栏
  sidebar,

  // 页脚
  footer: "文档持续更新，欢迎打赏支持作者",
  displayFooter: true,

  // 博客相关
  blog: {
    description: "携一身温柔烟火，做有温度、懂共情的赶路人。",
    intro: "/intro.html",
    medias: {
      // Baidu: "https://example.com",
      // BiliBili: "https://example.com",
      // Bitbucket: "https://example.com",
      // Dingding: "https://example.com",
      // Discord: "https://example.com",
      // Dribbble: "https://example.com",
      Email: "mailto:270490096@qq.com",
      // Evernote: "https://example.com",
      // Facebook: "https://example.com",
      // Flipboard: "https://example.com",
      Gitee: "https://blog.csdn.net/qq_23034755",
      // GitHub: "https://example.com",
      // Gitlab: "https://example.com",
      // Gmail: "mailto:info@example.com",
      // Instagram: "https://example.com",
      // Lark: "https://example.com",
      // Lines: "https://example.com",
      // Linkedin: "https://example.com",
      // Pinterest: "https://example.com",
      // Pocket: "https://example.com",
      // QQ: "https://example.com",
      // Qzone: "https://example.com",
      // Reddit: "https://example.com",
      // Rss: "https://example.com",
      // Steam: "https://example.com",
      // Twitter: "https://example.com",
      // Wechat: "https://example.com",
      // Weibo: "https://example.com",
      // Whatsapp: "https://example.com",
      // Youtube: "https://example.com",
      // Zhihu: "https://example.com",
      GitHub: "https://github.com/Zhengtianqi",
    },
  },

  // 加密配置
  encrypt: {
    config: {
      "/demo/encrypt.html": {
        hint: "Password: 1234",
        password: "1234",
      },
    },
  },

  // 多语言配置
  metaLocales: {
  },

  // 如果想要实时查看任何改变，启用它。注: 这对更新性能有很大负面影响
  // hotReload: true,

  // 此处开启了很多功能用于演示，你应仅保留用到的功能。
  markdown: {
    align: true,
    attrs: true,
    codeTabs: true,
    component: true,
    demo: true,
    figure: true,
    gfm: true,
    imgLazyload: true,
    imgSize: true,
    include: true,
    mark: true,
    plantuml: true,
    spoiler: true,
    kotlinPlayground: true,
    stylize: [
      {
        matcher: "Recommended",
        // oxlint-disable-next-line typescript/consistent-return
        replacer: ({ tag }) => {
          if (tag === "em") {
            return {
              tag: "Badge",
              attrs: { type: "tip" },
              content: "Recommended",
            };
          }
        },
      },
    ],
    sub: true,
    sup: true,
    tabs: true,
    tasklist: true,
    vPre: true,

    // 取消注释它们如果你需要 TeX 支持
    // math: {
    //   // 启用前安装 katex
    //   type: "katex",
    //   // 或者安装 @mathjax/src
    //   type: "mathjax",
    // },

    // 如果你需要幻灯片，安装 @vuepress/plugin-revealjs 并取消下方注释
    // revealjs: {
    //   plugins: ["highlight", "math", "search", "notes", "zoom"],
    // },

    // 在启用之前安装 chart.js
    chartjs: true,

    // insert component easily

    // 在启用之前安装 echarts
    echarts: true,

    // 在启用之前安装 flowchart.ts
    flowchart: true,

    // 在启用之前安装 mermaid
    mermaid: true,
    // playground: {
    //   presets: ["ts", "vue"],
    // },

    // 在启用之前安装 @vue/repl
    vuePlayground: true,

    // 在启用之前安装 sandpack-vue3
    sandpack: true,

    // 在启用之前安装 markmap-lib markmap-toolbar markmap-view
    markmap: true,
  },

  // 在这里配置主题提供的插件
  plugins: {
    blog: true,
    watermark: false,
    slimsearch: {
      // 插件选项
    },

    seo: {
      fallBackImage: "https://zhengtianqi.github.io/logo.svg",
      customHead: (head, page) => {
        // —— 仅在首页输出站点级 Sitelinks 引导结构化数据（先于 early-return） ——
        const isHome =
          page.path === "/" || page.path === "" || page.path === "/index.html";
        if (isHome) {
          // 引导 Bing/Google 展示站点搜索框（Sitelinks Searchbox）
          const siteLinksSchema = {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "郑天祺的博客",
            url: "https://zhengtianqi.github.io/",
            description: "携一身温柔烟火，做有温度、懂共情的赶路人。",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://zhengtianqi.github.io/?s={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          };
          head.push([
            "script",
            { type: "application/ld+json" },
            JSON.stringify(siteLinksSchema),
          ]);

          // 显式告诉搜索引擎：这些是希望被做成 Sitelinks 的子页候选
          const navSchema = {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "首页",
                url: "https://zhengtianqi.github.io/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "关于我",
                url: "https://zhengtianqi.github.io/intro.html",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "文章",
                url: "https://zhengtianqi.github.io/posts/",
              },
              {
                "@type": "ListItem",
                position: 4,
                name: "时间线",
                url: "https://zhengtianqi.github.io/timeline/",
              },
              {
                "@type": "ListItem",
                position: 5,
                name: "标签",
                url: "https://zhengtianqi.github.io/tags/",
              },
              {
                "@type": "ListItem",
                position: 6,
                name: "分类",
                url: "https://zhengtianqi.github.io/categories/",
              },
            ],
          };
          head.push([
            "script",
            { type: "application/ld+json" },
            JSON.stringify(navSchema),
          ]);
        }

        const pathSegments = page.path
          .replace(/\/$/, "")
          .split("/")
          .filter((seg) => seg && !seg.endsWith(".html"));

        if (pathSegments.length === 0) return;

        const breadcrumbItems = [
          {
            "@type": "ListItem",
            position: 1,
            name: "首页",
            item: "https://zhengtianqi.github.io/",
          },
        ];

        let currentPath = "";
        pathSegments.forEach((segment, index) => {
          currentPath += `/${segment}`;
          const name =
            ((page.titles as string[] | undefined)?.[index + 1]) ||
            segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

          breadcrumbItems.push({
            "@type": "ListItem",
            position: index + 2,
            name,
            item: `https://zhengtianqi.github.io${currentPath}.html`,
          });
        });

        const breadcrumbSchema = {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbItems,
        };

        head.push([
          "script",
          { type: "application/ld+json" },
          JSON.stringify(breadcrumbSchema),
        ]);
      },
    },

    // 启用之前需安装 @waline/client
    // 警告: 这是一个仅供演示的测试服务，在生产环境中请自行部署并使用自己的服务！
    comment: {
      provider: "Giscus",
      repo: "Zhengtianqi/Zhengtianqi.github.io",
      repoId: "MDEwOlJlcG9zaXRvcnkyMDMzNTQyOTk=",
      category: "Announcements",
      categoryId: "DIC_kwDODB7wu84DAu8D"
    },

    components: {
      components: ["Badge", "VPCard"],
    },

    icon: {
      prefix: "fa6-solid:",
    },
  },
});
