const status={
    START:0,
    PROCESSING:1,
    SUCCESS:2,
    ERROR_RESTRICTION:-2,
    ERROR_GENERAL:-3,
    YET_TO_START:-1
}

  class RequestBody 
    {
         URL;
         isSecure=false;
         password=null;
    constructor(URL,isSecure=false,password="")
    {
        this.URL = URL;
        this.isSecure = isSecure;
        this.password = password;
    }
}
export {status,RequestBody as ShortURLCreateRequestBody};