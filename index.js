const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const patient= require('./router/patient');
app.use('/patients', patient);

app.get('/', (req, res) => {
    res.send('Hospital Management API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});