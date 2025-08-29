const express = require('express')
const app = express()
const port = 3000
app.use(express.static('public'))


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('Hello About Us!')
})

app.get('/contact', (req, res) => {
  res.send('Hello Contact me !')
})

app.get('/blog', (req, res) => {
  res.send('Hello Blog!')
})

app.get('/blog/:slug', (req, res) => {
  //logic to fetch  intro to js  from  the db 
  console.log(req.params);
  console.log(req.query);
  
  res.send(`hello  ${req.params.slug}`)
})

// app.get('/blog/into-to-js', (req, res) => {
//   res.send('Hello into-to-js!')
// })

// app.get('/blog/into-to-python', (req, res) => {
//   res.send('Hello into-to-python!')
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
