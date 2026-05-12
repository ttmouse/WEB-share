# Gitea 百科

Gitea 是一个开源的自托管 Git 服务，是 Gogs 的社区分支。用 Go 语言编写，具有轻量级、高性能、易部署的特点。

## 核心特性

- **轻量级**：单一可执行文件，资源占用低，支持 ARM64 等多种架构
- **易于部署**：二进制运行，无需复杂依赖，支持 Docker 一键部署
- **功能完整**：代码仓库、Issue、PR、Wiki、CI/CD、团队管理一应俱全
- **开源免费**：MIT 许可证，完全开源，社区活跃，持续迭代

## 发展历程

- **2014**：Gogs 项目启动，由无闻 (Unknwon) 创建
- **2016**：Gitea 作为 Gogs 社区分支正式发布
- **2018**：Gitea 1.0 正式版发布
- **2025**：Gitea 1.25 正式版发布
- **2026-04**：Gitea 1.26 发布：Terraform registry、工作流可视化、全局维护模式

> 最新版本 1.26+，全球超 10 万+ 安装实例，GitHub 星标 58K+

## 与主流方案对比

| 特性 | Gitea | GitLab | Gogs | GitHub |
|------|-------|--------|------|--------|
| 部署复杂度 | 低 | 高 | 低 | SaaS |
| 资源占用 | ~100MB | >1GB | ~50MB | - |
| CI/CD | 内置 | 强大 | 插件 | Actions |
| 私有化部署 | ✓ | ✓ | ✓ | ✗ |

## 适用场景

- 企业内部代码托管
- 个人/小团队开发
- DevOps 基础设施
- 教育场景
- 中小企业

## 快速部署

### Docker Compose (推荐)

```yaml
version: "3"

services:
  gitea:
    image: gitea/gitea:latest
    container_name: gitea
    restart: unless-stopped
    ports:
      - "3000:3000"
      - "2222:22"
    volumes:
      - gitea-data:/data
      - /etc/timezone:/etc/timezone:ro
      - /etc/localtime:/etc/localtime:ro
    environment:
      - USER_UID=1000
      - USER_GID=1000

volumes:
  gitea-data:
```

### 二进制安装 (Linux)

```bash
# 下载二进制
wget -O gitea https://github.com/go-gitea/gitea/releases/latest/download/gitea-*-linux-amd64

# 添加执行权限
chmod +x gitea

# 运行
./gitea web
```

## 关键配置项

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| DOMAIN | 访问域名 | localhost |
| ROOT_URL | 完整访问 URL | http://localhost:3000/ |
| DISABLE_REGISTRATION | 禁用用户注册 | false |
| REQUIRE_SIGNIN_VIEW | 登录后才可查看 | false |

## Gitea Actions (CI/CD)

Gitea Actions 是内置的 CI/CD 系统，兼容 GitHub Actions 语法。

```yaml
name: CI

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Go
        uses: actions/setup-go@v5
        with:
          go-version: '1.21'
      - name: Build
        run: go build ./...
      - name: Test
        run: go test ./...
```

## 故障排查

### 常见问题

1. **页面加载缓慢**
   - 检查数据库连接，使用 PostgreSQL 替代 SQLite
   - 启用 Redis 缓存
   - 查看日志：`journalctl -u gitea -n 50`

2. **SSH 推送失败**
   - 确保 SSH 端口 (2222) 已开放
   - 检查 `~/.ssh/authorized_keys` 包含 gitea 公钥
   - 验证：`ssh -T git@your-server -p 2222`

3. **CI/CD 运行器不工作**
   - 确认 act_runner 已注册
   - 检查 runner 标签与 workflow 中的 runs-on 匹配

### 日志位置

```bash
# Docker
docker logs gitea

# 二进制安装
tail -f /var/log/gitea/gitea.log
```

## 相关链接

- [WEB-share 项目主页](./Home.md)
- [Gitea 官网](https://gitea.io/)
- [Gitea GitHub](https://github.com/go-gitea/gitea)
