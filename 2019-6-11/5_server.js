const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve('./www');

/*
    xxx.com?user=xx&pass=xx  接口

    xxx.com/1.html
*/
const app = http.createServer((req,res)=>{
    let ary = ['\.html','\.txt','\.js','\.css','\.less','\.sass'];
    let url = req.url;
    if(url !== '/favicon.ico'){
        let re = new RegExp('('+ary.join('|')+')');
        //拼出真实路径，超出www目录的请求（例如 /../../etc/passwd）直接拒绝
        let file = path.resolve(ROOT,'.'+decodeURIComponent(url.split('?')[0]));
        if(!file.startsWith(ROOT + path.sep)){
            res.statusCode = 403;
            res.end('403');
            return;
        }
        if(re.test(url)){
            fs.readFile(file,(error,data)=>{
                if(error){
                    res.write('404');
                }else{
                    res.setHeader('Content-type','text/html; charset=utf-8');
                    res.write(data);
                }
                res.end();
            });
            console.log(url);
        }
    }
});
app.listen(80);

