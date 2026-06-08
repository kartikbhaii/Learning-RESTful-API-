const express = require("express")
const bodyParser = require("body-parser")
const ejs = require("ejs")
const mongoose = require("mongoose")

const app = express()

app.set('view engine', 'ejs')

app.use(bodyParser.urlencoded({extended: true}))

app.use(express.static("public"))


mongoose.connect("mongodb://localhost:27017/wikiDB")

const articleSchema = new mongoose.Schema({
    title: String,
    content: String
})

const Article = mongoose.model("Article", articleSchema)

app.route("/articles")

.get((req,res)=>{
    Article.find()
    .then((foundArticles)=>{
        res.send(foundArticles);
        
    })
    .catch((err)=>{
        res.send(err);
        
    })
})

.post((req,res)=>{
    console.log(req.body.title);
    console.log(req.body.content);
    
    const newArticle = new Article({
        title: req.body.title,
        content: req.body.content
    })

    newArticle.save()
    .then(()=>{
        res.send("Successfully added a new article")
    })
    .catch((err)=>{
        res.send(err)
    })

})

.delete((req,res)=>{
    Article.deleteMany()
    .then(()=>{
        res.send("Successfully deleted all articles.")
    })
    .catch((err)=>{
        res.send(err)
    })
})



app.route("/articles/:articleTitle")

.get((req, res) => {
    Article.findOne({ title: req.params.articleTitle })
        .then((foundArticle) => {
            res.send(foundArticle);
        })
        .catch((err) => {
            res.send("No article matches.");
        });
})

.put((req,res)=>{
    Article.updateOne(
        {title: req.params.articleTitle},
        {title: req.body.title, content: req.body.content},
        {overwrite: true}
    )
    .then(()=>{
        res.send("Successfully updated.")
    })
    .catch((err)=>{
        res.send(err)
    })
})

.patch((req,res)=>{

    Article.updateOne(
        {title: req.params.articleTitle},
        {$set: req.body},
    )
    .then(()=>{
        res.send("Successfully updated")
    })
    .catch((err)=>{
        res.send(err)
    })
})

.delete((req,res)=>{
    Article.deleteOne(
        {title: req.params.articleTitle}
    )
    .then(() => {
        res.send("Successfully deleted the article.");
    })
    .catch((err) => {
        res.send(err);
    });
})






app.listen(3000, (req,res)=>{
    console.log("Server is running on port 3000");
})