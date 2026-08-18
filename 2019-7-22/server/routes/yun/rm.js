const express = require('express');
const router = express.Router();
const YunModel = require('../../model/yunModel'); //通过model创建数据


router.get('/',(req,res)=>{
    let {ary} = req.query;

    //前端传的是JSON数组字符串
    if(typeof ary === 'string'){
        try{
            ary = JSON.parse(ary);
        }catch(e){
            ary = [];
        }
    }

    //只允许合法的id列表，否则{$ne:xxx}之类的条件会删掉整个集合
    const ids = (Array.isArray(ary) ? ary : [])
        .filter(id=>typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id));

    if(!ids.length){
        res.status(400);
        res.json({
            code:1,
            msg:'参数错误'
        });
        return;
    }

    /*
        deleteMany 批量删除
            第一参数为对象，是查询条件
    */
   
    YunModel.deleteMany({_id:{$in:ids}},(err,data)=>{
        if(err){
            console.log('删除失败',err);
            return;
        }
        res.json({
            code:0,
            msg:data
        })

    })

   
   
})


module.exports = router;