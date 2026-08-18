export async function get(url){
    return await fetch('/api'+url).then(e=>{
        //fetch 只有网络错误才 reject，4xx/5xx 需要自己抛
        if(!e.ok){
            throw new Error('请求失败 '+e.status+' /api'+url);
        }
        return e.json();
    })
}

//rank
export async function rankFn(url){
    return await get(url).then(d=>d.rank.list);
}