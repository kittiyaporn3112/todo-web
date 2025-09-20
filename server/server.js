const express = require('express');
const app = express();
const { readdirSync } = require('fs');
const cors = require('cors');
const morgan = require('morgan')

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

readdirSync('./routes')
    .map((c) => app.use('/api', require('./routes/' + c)))

app.listen(5000,()=> console.log('server is running on port 5000'))