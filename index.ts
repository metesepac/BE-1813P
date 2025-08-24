import express, {Express} from 'express';
import knex from 'knex';
import bodyParser from "body-parser";


const db = knex({
    client: 'postgresql',
    connection: {
      database: 'BE1813P',
      user:     'postgres',
      password: '<<<<'
    }
  })

const app: Express = express()
app.use(bodyParser.json({limit: "100mb"}))
app.use(bodyParser.urlencoded({limit:"50mb", extended: true}))
const port=4000;

/* ------------------------------------------------------- */

/* SELECT categoryid, "name", description, created_at, updated_at, deleted_at FROM category; */
app.post("/categories",async (req,res)=>{
    db.insert({categoryid:req.body.categoryid, name:req.body.name,description:req.body.description,created_at:req.body.created_at}).from('category').then(
      function(){res.send("Kayıt Eklendi.")}
     ,function(){res.send("Bu ID Kullanılmaktadır.")}
    ) 
});



app.get("/categories",async (req,res)=>{

  switch (req.query.showDeleted) {
    case undefined:
            db.from('category').where({deleted_at:null}).then(data => 
            { if (data[0]!==undefined){
            res.json(data)
            }else {res.send("Kayıt yok.")}
            })
    break;
    case "onlyDeleted":
            db.from('category').whereNotNull("deleted_at").then(data => 
            { if (data[0]!==undefined){
            res.json(data)
            }else {res.send("Kayıt yok.")}
            })      
    break;  
    case "true":
            db.from('category').then(data => 
            { if (data[0]!==undefined){
            res.json(data)
            }else {res.send("Kayıt yok.")}
            })           
    break;
    case "false":
            db.from('category').where({deleted_at:null}).then(data => 
            { if (data[0]!==undefined){
            res.json(data)
            }else {res.send("Kayıt yok.")}
            })      
    break;
    default:
    break;
  }


 
});  

app.get("/categories/:id",async (req,res)=>{
  db.from("category").where({deleted_at:null,categoryid:req.params.id.toString()})
  .then(
    data=>
     { if (data[0]!==undefined){
         res.json(data)
      }else {res.send("Böyle bir id  yok.")}
   }
  )
});

app.patch("/categories/:id",async (req,res)=>{
  const a  = await db.from("category").select("categoryid").where({deleted_at:null,categoryid:req.params.id.toString()}); 
  const b  = await db.from("category").select("categoryid").where({categoryid:req.body.categoryid}); 
  if (JSON.stringify(a)!=='[]' && JSON.stringify(b)==='[]' || JSON.stringify(a)===JSON.stringify(b)){
        const now=new Date();
    db.from("category").where({deleted_at:null,categoryid:req.params.id.toString()}).update({
      categoryid:req.body.categoryid,description:req.body.description, name:req.body.name,
      created_at:req.body.created_at,updated_at:now
    })
    .then( function () {res.send("Kayıt Güncellendi.")},function () {res.send("ID kayıtlı değil. Hata var. Güncellenemedi.")})
    } else {res.send("ID kayıtlı değil. Hata var. Güncellenemedi.") }
});

app.delete("/categories/:id",async (req,res)=>{
  const a  = await db.from("category").select("categoryid").where({deleted_at:null,categoryid:req.params.id.toString()}); 
  if (JSON.stringify(a)!='[]'){
     const now=new Date();
 db.from("category").where({deleted_at:null,categoryid:req.params.id.toString()}).update({deleted_at:now})
 .then( function () {res.send("Silindi.")}
)
  }else {res.send("ID kayıtlı değil. Hata var. Silinemedi.")}
});

/* ------------------------------------------------------- */


/* SELECT productid, categoryid, "name", description, price, created_at, updated_at, deleted_at FROM product; */


app.post("/products", async (req,res)=>{
    db.insert({productid:req.body.productid, categoryid:req.body.categoryid,name:req.body.name,
        description:req.body.description,price:req.body.price,created_at:req.body.created_at}).from('product').then(
      function(){res.send("Kayıt Eklendi.")}
     ,function(){res.send("Bu ID Kullanılmaktadır.")}
    ) 
});

app.get("/products", async (req,res)=>{
    if (req.query.showDeleted===undefined && req.query.category===undefined){
            db.from('product').where({deleted_at:null}).then(data => 
            { if (data[0]!==undefined){
            res.json(data)
            }else {res.send("Kayıt yok.")}
            })
    } else {

    if (req.query.category===undefined){
                switch (req.query.showDeleted) {
                    case undefined:
                            db.from('product').where({deleted_at:null}).then(data => 
                            { if (data[0]!==undefined){
                            res.json(data)
                            }else {res.send("Kayıt yok.")}
                            })
                    break;
                    case "onlyDeleted":
                            db.from('product').whereNotNull("deleted_at").then(data => 
                            { if (data[0]!==undefined){
                            res.json(data)
                            }else {res.send("Kayıt yok.")}
                            })      
                    break;  
                    case "true":
                            db.from('product').then(data => 
                            { if (data[0]!==undefined){
                            res.json(data)
                            }else {res.send("Kayıt yok.")}
                            })           
                    break;
                    case "false":
                            db.from('product').where({deleted_at:null}).then(data => 
                            { if (data[0]!==undefined){
                            res.json(data)
                            }else {res.send("Kayıt yok.")}
                            })      
                    break;
                    default:
                    break;
                }
    }else {
                switch (req.query.showDeleted) {
                    case undefined:
                            db.from('product').where({categoryid:req.query.category,deleted_at:null}).then(data => 
                            { if (data[0]!==undefined){
                            res.json(data)
                            }else {res.send("Kayıt yok.")}
                            })
                    break;
                    case "onlyDeleted":
                            db.from('product').where({categoryid:req.query.category}).whereNotNull("deleted_at").then(data => 
                            { if (data[0]!==undefined){
                            res.json(data)
                            }else {res.send("Kayıt yok.")}
                            })      
                    break;  
                    case "true":
                            db.from('product').where({categoryid:req.query.category}).then(data => 
                            { if (data[0]!==undefined){
                            res.json(data)
                            }else {res.send("Kayıt yok.")}
                            })           
                    break;
                    case "false":
                            db.from('product').where({categoryid:req.query.category,deleted_at:null}).then(data => 
                            { if (data[0]!==undefined){
                            res.json(data)
                            }else {res.send("Kayıt yok.")}
                            })      
                    break;
                    default:
                    break;
                }
    }

}
});

app.get("/products/:id", async (req,res)=>{
  db.from("product").where({deleted_at:null,productid:req.params.id.toString()})
  .then(
    data=>
     { if (data[0]!==undefined){
         res.json(data)
      }else {res.send("Böyle bir id  yok.")}
   }
  )
});
/* SELECT productid, categoryid, "name", description, price, created_at, updated_at, deleted_at FROM product; */

app.patch("/products/:id", async (req,res)=>{
  const a  = await db.from("product").select("productid").where({deleted_at:null,productid:req.params.id.toString()}); 
  const b  = await db.from("product").select("productid").where({productid:req.body.productid}); 
  if (JSON.stringify(a)!=='[]' && JSON.stringify(b)==='[]' || JSON.stringify(a)===JSON.stringify(b)){
    const now=new Date();
    db.from("product").where({deleted_at:null,productid:req.params.id.toString()}).update({
      productid:req.body.productid,categoryid:req.body.categoryid,name:req.body.name
      ,description:req.body.description, price:req.body.price,created_at:req.body.created_at,updated_at:now
    })
    .then( function () {res.send("Kayıt Güncellendi.")},function () {res.send("ID kayıtlı değil. Hata var. Güncellenemedi.")})
    } else {res.send("ID kayıtlı değil. Hata var. Güncellenemedi.") }
});


app.delete("/products/:id", async (req,res)=>{
  const a  = await db.from("product").select("productid").where({deleted_at:null,productid:req.params.id.toString()}); 
  if (JSON.stringify(a)!='[]'){
     const now=new Date();
 db.from("product").where({deleted_at:null,productid:req.params.id.toString()}).update({deleted_at:now})
 .then( function () {res.send("Silindi.")}
)
  }else {res.send("ID kayıtlı değil. Hata var. Silinemedi.")}
});


/* ------------------------------------------------------- */
/* SELECT ingredientid, "name", is_allergen, created_at, updated_at, deleted_at FROM ingredient; */
app.post("/ingredients", async (req,res)=>{
    db.insert({ingredientid:req.body.ingredientid, is_allergen:req.body.is_allergen,name:req.body.name,
        created_at:req.body.created_at}).from('ingredient').then(
      function(){res.send("Kayıt Eklendi.")}
     ,function(){res.send("Bu ID Kullanılmaktadır.")}
    ) 
});

app.get("/ingredients", async (req,res)=>{
            db.from('ingredient').where({deleted_at:null}).then(data => 
            { if (data[0]!==undefined){
            res.json(data)
            }else {res.send("Kayıt yok.")}
            })
});

app.get("/ingredients/:id", async (req,res)=>{
  db.from("ingredient").where({deleted_at:null,ingredientid:req.params.id.toString()})
  .then(
    data=>
     { if (data[0]!==undefined){
         res.json(data)
      }else {res.send("Böyle bir id  yok.")}
   }
  )
});

app.patch("/ingredients/:id", async (req,res)=>{
  const a  = await db.from("ingredient").select("ingredientid").where({deleted_at:null,ingredientid:req.params.id.toString()}); 
  const b  = await db.from("ingredient").select("ingredientid").where({ingredientid:req.body.ingredientid}); 
  if (JSON.stringify(a)!=='[]' && JSON.stringify(b)==='[]' || JSON.stringify(a)===JSON.stringify(b)){
    const now=new Date();
    db.from("ingredient").where({deleted_at:null,ingredientid:req.params.id.toString()}).update({
      ingredientid:req.body.ingredientid,name:req.body.name
      ,is_allergen:req.body.is_allergen, price:req.body.price,created_at:req.body.created_at,updated_at:now
    })
    .then( function () {res.send("Kayıt Güncellendi.")},function () {res.send("ID kayıtlı değil. Hata var. Güncellenemedi.")})
    } else {res.send("ID kayıtlı değil. Hata var. Güncellenemedi.") }
});


app.delete("/ingredients/:id", async (req,res)=>{
  const a  = await db.from("ingredient").select("ingredientid").where({deleted_at:null,ingredientid:req.params.id.toString()}); 
  if (JSON.stringify(a)!='[]'){
     const now=new Date();
 db.from("ingredient").where({deleted_at:null,ingredientid:req.params.id.toString()}).update({deleted_at:now})
 .then( function () {res.send("Silindi.")}
)
  }else {res.send("ID kayıtlı değil. Hata var. Silinemedi.")}
});

app.listen(port, ()=>{

    console.log(`Port dinlenmektedir:   http://localhost:${port}/`);
})

