const jwt = require('jsonwebtoken');
const { secret } = require('./config');

//校验请求中的token，未登录或过期的请求直接拒绝
module.exports = function auth(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
        res.status(401);
        res.json({
            code: 1,
            msg: '没有登录'
        });
        return;
    }

    try {
        req.user = jwt.verify(token, secret).data;
        next();
    } catch (e) {
        res.status(401);
        res.json({
            code: 2,
            msg: '重新登录'
        });
    }
};
