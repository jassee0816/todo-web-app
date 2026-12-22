# 待办清单 Web 应用（Todo Web App）

一个基于原生 HTML / CSS / JavaScript 的待办清单小应用，用于课程项目演示：
新功能的分支开发、Pull Request 提交、代码审核与合并的完整协作流程。

## 已有基础功能（main 分支）

- 输入文本即可添加一条待办事项
- 点击条目左侧复选框，可标记 / 取消完成
- 点击删除按钮可移除一条待办事项
- 数据保存在浏览器 localStorage，刷新后不丢失
- 页面顶部显示待办 / 已完成数量统计

## 目录结构

```
todo-web-app/
├── index.html      # 页面结构
├── css/
│   └── style.css  # 页面样式
└── js/
    └── app.js      # 待办清单交互逻辑
```

## 运行方式

无需构建，直接用浏览器打开 `index.html` 即可；也可在目录下启动一个静态服务器：

```bash
python3 -m http.server 8000
# 访问 http://localhost:8000
```

## 协作流程说明

后续新功能将从 `main` 拉出独立的功能分支开发，通过 Pull Request 提交，
经审核通过后再合并回 `main`。
