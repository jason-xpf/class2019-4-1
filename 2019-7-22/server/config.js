const secret = process.env.JWT_SECRET;

if (!secret) {
    throw new Error('缺少环境变量 JWT_SECRET，请先设置签名密钥再启动服务');
}

module.exports = {
    secret,
    tokenExpiresIn: Number(process.env.TOKEN_EXPIRES_IN) || 3600
};
