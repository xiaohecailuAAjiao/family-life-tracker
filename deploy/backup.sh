#!/bin/bash
set -e

BACKUP_DIR="/opt/myStation/backups"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p "$BACKUP_DIR"

# 从 .env 读取数据库密码和数据库名称
if [ -f /opt/myStation/.env ]; then
  source <(grep -E '^DB_PASSWORD|^DB_NAME' /opt/myStation/.env | xargs -I {} echo "export {}")
fi

echo "[$(date)] Starting backup..."

docker exec flt-mysql mysqldump -u root -p"${DB_PASSWORD}" "${DB_NAME:-family_life_tracker}" > "$BACKUP_DIR/db_$DATE.sql" 2>/dev/null

if [ $? -eq 0 ]; then
  echo "[$(date)] Backup completed: db_$DATE.sql ($(du -h "$BACKUP_DIR/db_$DATE.sql" | cut -f1))"
else
  echo "[$(date)] Backup FAILED!"
  exit 1
fi

# 清理 7 天前的旧备份
find "$BACKUP_DIR" -name "db_*.sql" -mtime +7 -delete
