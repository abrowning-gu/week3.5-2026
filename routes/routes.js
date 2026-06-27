function routes(app,siteroot){

    app.get("/",function(res,req){

        res.sendFile(path.join(siteroot,"www/index.html"));
    })

    app.post('/api/login',function(req,res){

        if (!req.body){
            return res.sendStatus(400);
        }

        let customer= {};
        customer.message = "";
        customer.valid = false;

        if( req.body.email == "abc@com.au" && req.body.pwd =="123"){

            customer.valid = true;
            customer.message = 'Successful Login';

        }else{
            customer.valid = false;
            customer.message = 'Credentials do not match.';
        }

        res.send(customer);
    })
}

export {routes}