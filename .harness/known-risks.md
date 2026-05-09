# Known Risks

## 当前已知风险

1. **fileList.json 路径硬编码**
   - fetch 路径为 `/fileList.json`，无配置项
   - 如果部署到子路径，需要修改代码

2. **无测试框架**
   - 每次改动需手动验证
   - 重构风险较高

3. **iframe 同源限制**
   - iframe 预览依赖浏览器同源策略
   - 跨域 HTML 文件可能无法预览

## 来源

- generated_by_hermes
