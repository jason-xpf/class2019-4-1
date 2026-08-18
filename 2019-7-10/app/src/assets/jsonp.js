export default function jsonp(json){
    let fnName = 'artiList';//'jQuery_'+ (Date.now());
    window[fnName] = function (data){
       json.success (data);
    //    delete window[fnName];
        window[fnName] = null;
    }

    //动态创建都异步
    let oS = document.createElement('script');
    // oS.src = json.url + '?' +new URLSearchParams(json.data) + '&'+json.callback+'='+fnName;
    // json.data[json.callback] = fnName; 
    oS.src = json.url + '?' +new URLSearchParams(json.data);
    //请求失败时不能默默失败，把错误报给调用者
    oS.onerror = function(){
        window[fnName] = null;
        const error = new Error('jsonp 请求失败: ' + oS.src);
        if(json.error){
            json.error(error);
        }else{
            throw error;
        }
    };
    document.getElementsByTagName('head')[0].appendChild(oS);
    oS.remove();
}