const http = require('http');
const fs = require('fs');
const path = require('path');
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const adoptionsFilePath = path.join(__dirname, 'adoption.json');

fs.access(adoptionsFilePath, fs.constants.F_OK, (err) => {
    if (err) {
        console.error('File not found!');
    } else {
        console.log('File exists, nice finally now starting reading it!.');
    }
});

app.use(express.static(__dirname));

app.post('/adopt', (req, res) => {
    const adoptionData = req.body;

    fs.readFile(adoptionsFilePath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return res.status(500).json({ message: 'There was something wrong saving your adoption data, lemme fix it real quick.' });
        }

        let adoptions = [];
        if (data.trim() !== '') {
            try {
                adoptions = JSON.parse(data);
            } catch (parseError) {
                console.error('Error parsing JSON:', parseError);
                return res.status(500).json({ message: 'Error parsing adoption data.' });
            }
        }

        adoptions.push(adoptionData);

        fs.writeFile(adoptionsFilePath, JSON.stringify(adoptions, null, 2), (err) => {
            if (err) {
                console.error('Error writing to file:', err);
                return res.status(500).json({ message: 'There was something wrong saving your adoption data :(.' });
            }

            console.log('New adoption data:', adoptionData);
            res.json({ message: 'Thank you for adopting! You will not regret this decision.' });
        });
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});