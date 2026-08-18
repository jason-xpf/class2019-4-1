const express = require('express')
const router = express.Router();

const UserModel = require('../model/userModel');

router.post('/',(req,res)=>{
    let {id} = req.body;
    
    UserModel.findById({_id:id},(err,data)=>{
        if(err){
            console.error(err);
            res.json({code:1,msg:'更新失败'});
            return;
        }
        if(!data){
            res.json({code:2,msg:'用户不存在'});
            return;
        }
        data.rank = ++ data.rank;
        data.save((saveErr,dd)=>{
            if(saveErr){
                console.error(saveErr);
                res.json({code:1,msg:'更新失败'});
                return;
            }
            res.json({
                code:0,
                id:dd._id,
                rank:dd.rank,
                user:dd.user
            })
        });
    })
});

module.exports = router;