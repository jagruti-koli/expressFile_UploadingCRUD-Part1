const express = require('express');

const app = express()

const PORT = 3000
const HOST = '127.0.0.1'

app.use(express.static('public/'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

const fs = require('fs')

const connection = require('./config/db')
const profileSchema = require('./model/userProfile')

const multer = require('multer')

const storage = multer.diskStorage({
    destination: 'public/users/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + "_" + file.originalname)
    }
})

const upload = multer({ storage: storage })

app.get('/', (req, res) => {
    res.render('signup.ejs')
})

app.post('/saveform', upload.single('userProfile'), async (req, res) => {
    try {
        const { userName, userEmail, userPassword } = req.body

        const userProfile = req.file ? req.file.filename : "";

        const result = new profileSchema({ userName, userEmail, userPassword, userProfile })
        await result.save()

        return res.send(`
        <script>
        alert("Profile Created Successfully...");
        window.location.href='/profiles'
        </script>
        `)
    } catch (error) {
        console.log("Internal Server Error" + err)
        return res.send("<h1>Internal Server Error...Faild to create</h1>")
    }

})

app.get('/profiles', async (req, res) => {
    try {
        const result = await profileSchema.find()

        const obj = { data: result }
        res.render('profiles.ejs', obj);
    }
    catch (err) {
        console.log("Internal Server Error" + err)
        return res.send("<h1>Internal Server Error</h1>")
    }

})

app.get('/delete/:id', async(req, res)=>{
    try {
        let id = req.params.id
    
        const user = await profileSchema.findById(id);
        fs.unlinkSync('./public/users/'+ user.userProfile);

        await profileSchema.findByIdAndDelete(id)

        res.redirect('/profiles')
    } catch (err) {
        console.log("Internal Server Error" + err)
        return res.send("<h1>Internal Server Error...Faild to delete</h1>")
    }
})

app.listen(PORT, HOST, () => {
    console.log(`server is running on http://${HOST}:${PORT}`);

})