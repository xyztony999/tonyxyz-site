// 由宝塔面板生成的站点配置生成 deploy/nginx-tonyxyz.cn.conf（中文站 tonyxyz.cn）。
// 面板生成的配置就是服务器上的 /www/server/panel/vhost/nginx/html_tonyxyz.cn.conf，把它拷到本机后运行：
//   pnpm run nginx:conf html_tonyxyz.cn.conf deploy/nginx-tonyxyz.cn.conf
// 省略第二个参数时结果写到标准输出。
//
// 只改三处（都带「新增」标记），其余内容原样保留，面板的 SSL、HTTP/2、HTTP/3、证书验证规则都不受影响：
//   1. www.tonyxyz.cn 301 到 tonyxyz.cn
//   2. 两个统一响应头（X-Content-Type-Options、Referrer-Policy）
//   3. 面板默认的静态资源缓存规则换成站点内容的 location，文件取自 current 符号链接
// 每一处都要求在原文件里恰好命中一次。面板以后改了模板、命中不上时直接报错，不会生成一份错的配置。
import { readFileSync, writeFileSync } from 'node:fs';

// pnpm 12 会把 `--` 原样传给脚本，这里忽略它，带不带 `--` 的写法都能用
const args = process.argv.slice(2);
if (args[0] === '--') args.shift();

const [input, output] = args;
if (!input) {
  console.error('用法：node scripts/make-nginx-conf.mjs <面板里的 html_tonyxyz.cn.conf> [输出文件]');
  process.exit(2);
}

const header = [
  '# tonyxyz.cn 中文站的 nginx 站点配置。由 scripts/make-nginx-conf.mjs 从宝塔面板生成的配置变换而来，不要手改。',
  '#',
  '# 用法：宝塔 → 网站 → tonyxyz.cn → 设置 → 配置文件，用本文件全文替换后保存（面板保存前会先跑 nginx -t）。',
  '# 对应的服务器文件是 /www/server/panel/vhost/nginx/html_tonyxyz.cn.conf，替换前先备份。完整步骤见 deploy/README.md。',
  '#',
  '# 相对面板生成的配置只改了三处，都带「新增」标记：',
  '#   1. www.tonyxyz.cn 301 到 tonyxyz.cn',
  '#   2. 两个统一响应头（X-Content-Type-Options、Referrer-Policy）',
  '#   3. 面板默认的静态资源缓存规则换成站点内容的 location，文件取自 current 符号链接',
  '# 其余部分（SSL、HTTP/2、HTTP/3、证书验证、敏感文件拦截、日志）保持面板原样。',
  '#',
  '# 面板里的某些设置（SSL、伪静态、缓存过期时间等）会重写这个文件。改过之后：',
  '# 把面板里的配置另存一份，重新跑一遍脚本，再粘贴回去。',
  '',
  '',
].join('\n');

let conf = readFileSync(input, 'utf8').replace(/\r\n/g, '\n');

// 用 lines 替换恰好命中一次的片段（每行自动补换行）。
// 命中不上或命中多次都说明面板的模板变了，停下比生成一份错的配置好。
function replaceOnce(pattern, lines, what) {
  const hits = conf.split(pattern).length - 1;
  if (hits !== 1) {
    console.error(`「${what}」在 ${input} 里命中 ${hits} 次，应当恰好 1 次。面板可能改了站点模板，先核对再改脚本。`);
    process.exit(1);
  }
  conf = conf.replace(pattern, () => lines.join('\n') + '\n');
}

const ROOT = '/www/wwwroot/tonyxyz.cn/current';

// 1. www → 不带 www。放在证书验证规则之后：续签时 www 的验证文件照常由上面的 well-known 规则返回。
replaceOnce(
  '    #CERT-APPLY-CHECK--END\n',
  [
    '    #CERT-APPLY-CHECK--END',
    '',
    '    # 新增：带 www 的地址不是正式地址，301 到不带 www 的地址（canonical、站点地图都指向它）。',
    '    if ($host = www.tonyxyz.cn) {',
    '        return 301 https://tonyxyz.cn$request_uri;',
    '    }',
  ],
  '证书验证区块结尾',
);

// 2. 统一响应头。放在 SSL 区块之外，面板改 SSL 设置重写那个区块时不受影响。
replaceOnce(
  '    #SSL-END\n',
  [
    '    #SSL-END',
    '',
    '    # 新增：站点统一的响应头。',
    '    add_header X-Content-Type-Options nosniff always;',
    '    add_header Referrer-Policy strict-origin-when-cross-origin always;',
  ],
  'SSL 区块结尾',
);

// 3. 站点内容。面板默认的两条规则按扩展名缓存，而且用的是上面面板的 root，
//    对这个站点来说既取不到文件，也会把 HTML 缓存 12 小时，整段换掉。
replaceOnce(
  / {4}location ~ \.\*\\\.\(gif\|jpg\|jpeg\|png\|bmp\|swf\)\$\n {4}\{\n {8}expires +30d;\n {8}error_log \/dev\/null;\n {8}access_log \/dev\/null;\n {4}\}\n\n {4}location ~ \.\*\\\.\(js\|css\)\?\$\n {4}\{\n {8}expires +12h;\n {8}error_log \/dev\/null;\n {8}access_log \/dev\/null;\n {4}\}\n/,
  [
    '    # 新增：站点内容。',
    '    # 发布脚本（deploy/deploy-cn.sh）把每次构建放进 releases/<时间戳>/，current 符号链接指向线上的那一版。',
    '    # 上面面板的 root 不动（证书续签的验证文件按它查找），站点文件在这里单独指向 current。',
    '    location / {',
    `        root ${ROOT};`,
    '        try_files $uri $uri/ =404;',
    '        error_page 404 /404.html;',
    '',
    '        # HTML 每次都向服务器确认有没有新版本，发布后立刻生效。',
    '        # 缓存只用 expires 设置，不用 add_header：location 里一旦出现 add_header，上层的 HSTS、Alt-Svc 就不再继承。',
    '        expires -1;',
    '    }',
    '',
    '    # 新增：/_astro/ 下的构建产物文件名带内容哈希，可以长期缓存',
    '    location ^~ /_astro/ {',
    `        root ${ROOT};`,
    '        expires 1y;',
    '        access_log off;',
    '    }',
    '',
    '    # 新增：图片等文件名不带哈希的静态文件，缓存一天',
    '    location ~* \\.(gif|jpg|jpeg|png|bmp|swf|webp|avif|svg|ico|x-icon|woff2?)$ {',
    `        root ${ROOT};`,
    '        expires 1d;',
    '        access_log off;',
    '    }',
  ],
  '面板默认的静态资源缓存规则',
);

const result = header + conf;
if (output) {
  writeFileSync(output, result);
  console.error(`已写入 ${output}`);
} else {
  process.stdout.write(result);
}
