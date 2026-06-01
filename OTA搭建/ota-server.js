const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 8080;
const OTA_FILE = 'update.zip';
const OTA_PATH = path.join(__dirname, OTA_FILE);

function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal && iface.address.startsWith('192.168')) {
                return iface.address;
            }
        }
    }
    return '127.0.0.1';
}

const LOCAL_IP = getLocalIP();

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    // 新增：提取纯路径（去除查询参数），兼容可能的路径拼接问题
    const cleanPath = pathname.split('?')[0]; 

    // 增强调试日志：打印完整URL、解析后的pathname、清理后的路径
    console.log(`收到请求：${req.method} ${req.url}`);
    console.log(`解析后的 pathname：${pathname}`);
    console.log(`清理查询参数后的路径：${cleanPath}`);

    // 调整：使用cleanPath匹配，兼容可能的路径解析异常
    if (cleanPath === '/OtaUpdater/android') {
        console.log('✅ 路径匹配成功，返回 OTA 头');
        res.setHeader('OtaPackageName', 'update.zip');
        res.setHeader('OtaPackageVersion', '1.0.2');
        res.setHeader('OtaPackageLength', getFileSize(OTA_PATH));
        res.setHeader('OtaPackageUri', `http://${LOCAL_IP}:${PORT}/${OTA_FILE}`);
        res.setHeader('description', 'System update: bug fixes');

        res.writeHead(200);
        res.end('');
        return;
    }

    // 处理 OTA 包下载（同样增强兼容）
    if (cleanPath === `/${OTA_FILE}`) {
        if (fs.existsSync(OTA_PATH)) {
            const stat = fs.statSync(OTA_PATH);
            res.writeHead(200, {
                'Content-Type': 'application/zip',
                'Content-Length': stat.size
            });
            fs.createReadStream(OTA_PATH).pipe(res);
        } else {
            res.writeHead(404);
            res.end('OTA 包不存在');
        }
        return;
    }

    // 路径不匹配，返回 404（增加日志，标注具体不匹配的路径）
    console.log(`❌ 路径不匹配，返回 404 | 期望路径：/OtaUpdater/android 或 /${OTA_FILE} | 实际路径：${cleanPath}`);
    res.writeHead(404);
    res.end('Not Found');
});

function getFileSize(file) {
    try {
        return fs.statSync(file).size.toString();
    } catch (e) {
        return '0';
    }
}

server.listen(PORT, '0.0.0.0', () => {
    console.log('✅ OTA 服务器启动成功！');
    console.log('本机IP地址：', LOCAL_IP);
    console.log('检查升级地址：', `http://${LOCAL_IP}:${PORT}/OtaUpdater/android`);
    console.log('OTA包下载地址：', `http://${LOCAL_IP}:${PORT}/${OTA_FILE}`);
});