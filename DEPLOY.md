# 阿里云 ECS 部署指南

## 架构概览

```
ECS 实例 (公网 IP)
  ├── Nginx (:80)  ← 前端静态文件 + /api 反向代理
  │     └── → Express API (:3000)  ← 后端服务
  │           └── → MySQL (:3306)   ← 数据库
```

---

## 一、ECS 准备

### 1. 购买 ECS 实例（建议配置）
| 配置项 | 建议值 |
|--------|--------|
| **地域** | 选择离用户近的（如华东1-杭州） |
| **实例规格** | 2核4G (ecs.c6.large) 或以上 |
| **操作系统** | Ubuntu 22.04 / CentOS 7.9 |
| **带宽** | 3~5 Mbps（按需付费）或固定带宽 |
| **安全组** | 开放 **80**、**443**、**22** 端口 |

### 2. 配置安全组规则

在阿里云控制台 → 网络与安全 → 安全组，添加入方向规则：

| 协议 | 端口范围 | 授权对象 | 说明 |
|------|----------|----------|------|
| TCP | 80 | 0.0.0.0/0 | HTTP 访问 |
| TCP | 443 | 0.0.0.0/0 | HTTPS（可选，后续加） |
| TCP | 22 | 你的IP/32 | SSH 登录 |

> **注意：MySQL 的 3306 端口不要对公网开放！** Docker 内部网络通信即可。

---

## 二、ECS 环境初始化

SSH 登录到 ECS：

```bash
# 1. 更新系统包
sudo apt update && sudo apt upgrade -y

# 2. 安装 Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER

# 3. 安装 docker-compose（如果 Docker 没自带 compose 插件）
sudo apt install -y docker-compose-plugin

# 4. 安装 Git
sudo apt install -y git

# 5. 验证安装
docker --version
docker compose version
```

---

## 三、部署项目

### 方式 A：通过 Git 克隆（推荐）

```bash
# 1. 将代码推送到 GitHub/Gitee 仓库后，在 ECS 上克隆
cd /opt
git clone https://github.com/你的用户名/family-life-tracker.git myStation
cd myStation

# 2. 复制生产环境变量并修改关键配置
cp .env.production .env
nano .env   # ⚠️ 务必修改 JWT_SECRET 和 DB_PASSWORD！

# 3. 启动所有服务                         
docker compose up -d --build

# 4. 查看运行状态
docker compose ps
docker compose logs -f
```

### 方式 B：直接上传代码

```bash
# 本地打包项目（排除 node_modules 等）
cd e:/myStation
tar --exclude='node_modules' --exclude='dist' \
    --exclude='.git' --exclude='.env' -czvf deploy.tar.gz .

# 通过 SCP 上传到 ECS
scp deploy.tar.gz root@你的ECS公网IP:/opt/

# 在 ECS 上解压并部署
ssh root@你的ECS公网IP
mkdir -p /opt/myStation && cd /opt/myStation
tar -xzvf ../deploy.tar.gz
cp .env.production .env && nano .env
docker compose up -d --build
```

---

## 四、常用运维命令

```bash
# 查看所有容器状态
docker compose ps

# 查看日志（实时跟踪）
docker compose logs -f              # 全部日志
docker compose logs -f server       # 仅后端日志
docker compose logs -f client       # 仅前端/Nginx 日志
docker compose logs -f mysql        # 仅数据库日志

# 重启某个服务
docker compose restart server

# 重构并重启（更新代码后执行）
docker compose up -d --build

# 停止所有服务
docker compose down

# 停止并删除数据（⚠️ 数据会丢失！）
docker compose down -v

# 进入容器内部调试
docker compose exec server sh
docker compose exec mysql mysql -u root -p
```

---

## 五、验证部署

```bash
# 1. 检查健康检查接口
curl http://localhost/api/health

# 2. 浏览器访问（替换为你的 ECS 公网 IP）
http://你的ECS公网IP

# 默认管理员账号: admin / 123456
```

---

## 六、域名 + HTTPS（可选推荐）

### 1. 域名解析
在阿里云域名管理中添加 A 记录：
- `@` → 你的 ECS 公网 IP
- `www` → 你的 ECS 公网 IP

### 2. 使用 Certbot 申请免费 SSL 证书

```bash
# 安装 certbot
sudo apt install -y certbot python3-certbot-nginx

# 自动申请证书并配置 Nginx
certbot --nginx -d yourdomain.com -d www.yourdomain.com

# 设置自动续期
sudo systemctl enable certbot.timer
```

### 3. 修改 docker-compose.yml 添加 443 端口映射和 SSL 配置

```yaml
client:
  ports:
    - "80:80"
    - "443:443"
  volumes:
    - ./deploy/nginx-prod.conf:/etc/nginx/conf.d/default.conf:ro
    - ./letsencrypt:/etc/letsencrypt:ro
```

---

## 七、备份策略

### 数据库自动备份（每日凌晨 3 点）

创建 `/opt/myStation/deploy/backup.sh`：

```bash
#!/bin/bash
BACKUP_DIR="/opt/myStation/backups"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR

docker exec flt-mysql mysqldump -u root -p${DB_PASSWORD} ${DB_NAME} > "$BACKUP_DIR/db_$DATE.sql"

# 保留最近 7 天的备份
find $BACKUP_DIR -name "db_*.sql" -mtime +7 -delete

echo "[$(date)] Backup completed: db_$DATE.sql"
```

添加 crontab：
```bash
crontab -e
# 添加以下行（每天凌晨 3 点执行）
0 3 * * * /opt/myStation/deploy/backup.sh >> /opt/myStation/backups/backup.log 2>&1
```

---

## 八、故障排查

| 问题 | 排查命令 |
|------|----------|
| 服务未启动 | `docker compose ps` 和 `docker compose logs` |
| 端口被占用 | `ss -tlnp \| grep :3000` |
| 数据库连接失败 | `docker compose exec mysql mysql -u root -p` 手动连接测试 |
| 前端空白页面 | `docker compose exec client cat /var/log/nginx/error.log` |
| API 返回 502 | `docker compose logs server` 检查后端是否正常运行 |

---

## 文件清单

```
e:/myStation/
├── docker-compose.yml      # ✨ 新增 - 容器编排
├── .env.production          # ✨ 新增 - 生产环境变量模板
├── .env.example             # ✅ 更新 - 补全数据库配置
├── server/
│   ├── Dockerfile           # ✨ 新增 - 服务端镜像构建
│   └── .dockerignore        # ✨ 新增
├── client/
│   ├── Dockerfile           # ✨ 新增 - 前端镜像构建
│   ├── nginx.conf           # ✨ 新增 - Nginx 反向代理配置
│   └── .dockerignore        # ✨ 新增
└── deploy/
    └── backup.sh            # ✨ 新增 - 数据库备份脚本（可选使用）
```
