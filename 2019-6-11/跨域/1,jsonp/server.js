let express = require('express');
let app = express();

app.get('/say',function(req,res){
    let {wd,cb} = req.query;//查询字符串
    console.log(wd);
    //回调函数名只允许合法标识符，否则会把任意脚本拼进响应里
    if(!/^[A-Za-z_$][A-Za-z0-9_$.]*$/.test(cb || '')){
        res.status(400).end('bad callback');
        return;
    }
    res.type('text/javascript');
    res.end(`${cb}('No，Thanks')`);
})
app.listen(3002);