const express = require('express');
const router = express.Router();
const UserModel = require('../../model/userModel'); //通过model创建数据
//https://www.cnblogs.com/xuxinstyle/p/9675541.html
const { secret, tokenExpiresIn } = require('../../config');
const { verify } = require('../../pass');
const jwt = require('jsonwebtoken');
function generateToken(data){
    let created = Math.floor(Date.now() / 1000); //生成一个时间
    //设置token的
    let token = jwt.sign({
        data,
        exp: created + tokenExpiresIn //过期时间
    },secret);
    return token;
}

router.post('/',(req,res)=>{
    let user = typeof req.body.user === 'string' ? req.body.user : '';
    let pass = typeof req.body.pass === 'string' ? req.body.pass : '';
    if(user && pass){
        //用户名是否为手机号
        if(/^1[3456789]\d{9}$/.test(user)){
            UserModel.findOne({user},(err,data)=>{
                if(!err){
                    //用户不存在或密码错误，返回同样的提示
                    if( data === null || !verify(pass,data.pass) ){
                        res.status(401);
                        res.json({
                            code:1,
                            msg:'请检查您的用户名和密码'
                        });
                    }else{
                        const {_id,user,sex,age,type,pic} = data;
                        const safeData = {_id,user,sex,age,type,pic};
                        //设置token
                        let token = generateToken(safeData);
                        res.json({
                            code:0,
                            msg:safeData,
                            token
                        })
                    }
                }
            })
        }else{
            res.json({
                code:2,
                msg:'用户名格式错误'
            })
        }
       
    }else{
        //400
        res.status(400);
        res.json({
            code:3,
            msg:'用户名参数错误'
        })
    }
});


module.exports = router;