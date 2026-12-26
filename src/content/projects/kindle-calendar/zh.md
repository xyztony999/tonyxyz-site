---
lang: zh
summary: >-
  一个很小的 Flask 服务，把天气、农历与节气、节假日、空气质量和每日一言渲染成灰度分区图片。Kindle 通过 Wi-Fi 自行拉取，只刷新变化的区域，于是屏幕可以整天亮着、几乎不耗电，也不用开着电脑。
highlights:
  - "五页轮播：今日（分钟级时钟）、一周、月历（标注班休）、逐时详情、黄历，每页页脚是每日一言。"
  - "为省电而设计：时钟每分钟用本地字形局刷一次，不联网；分区图只在 ETag 变化时拉取；定时全刷清除残影。"
  - "Web 管理端可调整页面顺序与停留时间、搜索城市、配置一言来源、导入导出配置。"
  - "可通过 Render、Docker、宝塔编排或 GitHub Actions 部署到阿里云 ECS。"
---

## 技术实现

服务端是 Flask 加 Pillow，农历用 lunar-python，节假日用 icalendar，城市检索用 Open-Meteo。设备端是一个 shell 脚本（`kindle/dash.sh`），用 fbink 与 eips 绘制，只刷新变化的区域。城市、分辨率和字体都在 YAML 里配置。
