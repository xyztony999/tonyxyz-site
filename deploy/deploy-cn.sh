#!/usr/bin/env bash
# 中文版发布脚本：在服务器上执行，由 .github/workflows/deploy-cn.yml 通过 SSH 调用（appleboy/ssh-action 的 script_path）。
#
# 目录结构：
#   $DEPLOY_DIR/site.tgz            流水线上传的构建产物
#   $DEPLOY_DIR/releases/<时间戳>/  每次发布一个目录
#   $DEPLOY_DIR/current -> releases/<某次发布>   nginx 从这里读站点文件（见 nginx-tonyxyz.cn.conf），切换它就是发布
#
# 回滚到某个旧版本（在服务器上执行）：
#   cd /www/wwwroot/tonyxyz.cn && ls -1d releases/*/ | sort -r     # 目录名是时间戳，从新到旧
#   ln -sfn "$(readlink -f releases/<旧版本目录>)" current.tmp && mv -Tf current.tmp current
set -euo pipefail

DIR="${DEPLOY_DIR:-/www/wwwroot/tonyxyz.cn}"
KEEP=5

cd "$DIR"
mkdir -p releases

release="releases/$(date +%Y%m%d%H%M%S)"
# 同一秒内重复发布时避免目录名撞车
while [ -e "$release" ]; do
  release="${release}.r"
done
mkdir -p "$release"
# --no-same-owner：不沿用打包机的 uid/gid（映射到这台机器上会是别的账号），文件归 root，nginx 只需要读权限
tar -xzf site.tgz -C "$release" --no-same-owner
if [ ! -s "$release/index.html" ]; then
  echo "解压后没有 index.html，终止，不切换版本"
  rm -rf "$release"
  exit 1
fi

# 原子切换：先建临时链接，再用 mv -T 覆盖；nginx 的 root 指向 current，不需要重载
ln -sfn "$(readlink -f "$release")" current.tmp
mv -Tf current.tmp current
rm -f site.tgz

# 只保留最近 KEEP 个版本。按目录名排序而不是按 mtime：tar 解压会恢复构建时的目录时间，
# 用 mtime 判断新旧可能把刚发布的版本当成旧版本删掉。
ls -1d releases/*/ | sort -r | tail -n +"$((KEEP + 1))" | xargs -r rm -rf --

echo "已发布：$(readlink -f current)"

# 健康检查：本机 nginx 是否已经在用新目录提供服务（站点还没切换到 current 时只提示，不算失败）。
# 请求 443 而不是 80：面板的站点配置会把 80 跳转到 https，在 80 上拿不到页面。
# 先把页面取回来再判断，不写成 curl | grep -q：grep 一匹配到就退出，curl 可能因为管道被关而以 23 结束，
# 在 pipefail 下整条管道会被判为失败（偶发，实测约 2%）。
page=$(curl -fsSk -m 5 --resolve tonyxyz.cn:443:127.0.0.1 https://tonyxyz.cn/ 2>/dev/null || true)
if [[ "$page" == *'<html lang="zh-CN"'* ]]; then
  echo "健康检查通过：nginx 已在提供中文站"
else
  echo "提示：文件已就位，但 nginx 还没有把 tonyxyz.cn 指到 $DIR/current。切换方法见 deploy/README.md。"
fi
