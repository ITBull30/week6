const  express = require('express');
const router = express.Router();
const data = require('../data/countries.json');

router.get('/', (req, res) =>{
    res.status(200).json(data);
});

router.get('/:contryId', (req, res) =>{
    const requestedContryId = req.params.contryId; // "1"
    const contry = data.countries.filter(contryInData => { //1
        if(contryInData.id.toString() === requestedContryId) {
            return contryInData;
        }
    });       

    res.status(200).json(contry);
});

module.exports = router;


