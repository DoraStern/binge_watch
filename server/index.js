const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3001;

app.use(bodyParser.json());
app.use(cors({
    origin: 'http://localhost:3000'
}));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'fullastack'
});

db.connect((err) => {
    if (err) {
        console.error('MySQL connection error:', err); // Log connection error
        throw err;
    }
    console.log('MySQL connected...');
});
// Register route
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 8);

    const sql = 'INSERT INTO user (username, password) VALUES (?, ?)';
    db.query(sql, [username, hashedPassword], (err, result) => {
        if (err) {
            console.error('Error during registration:', err); // Log the error
            return res.status(500).send(err); // Send back the error message
        }
        res.send({ message: 'User registered successfully' });
    });
});


// Login route
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const sql = 'SELECT * FROM user WHERE username = ?';
    db.query(sql, [username], (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }
        if (results.length === 0) {
            return res.status(400).send({ message: 'User not found' });
        }
        const user = results[0];
        const passwordIsValid = bcrypt.compareSync(password, user.password);
        if (!passwordIsValid) {
            return res.status(401).send({ auth: false, token: null });
        }
        const token = jwt.sign({ id: user.id }, 'secret', { expiresIn: 86400 }); // 24 hours
        res.status(200).send({ auth: true, token });
    });
});

// Add to Library route
app.post('/add-to-library', (req, res) => {
    const token = req.headers['x-access-token'];
    if (!token) {
        return res.status(401).send({ auth: false, message: 'No token provided.' });
    }

    jwt.verify(token, 'secret', (err, decoded) => {
        if (err) {
            return res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
        }

        const userId = decoded.id;
        const { showId } = req.body;

        const sql = 'INSERT INTO user_library (user_id, show_id) VALUES (?, ?)';
        db.query(sql, [userId, showId], (err, result) => {
            if (err) {
                console.error('Error adding show to library:', err);
                return res.status(500).send(err);
            }
            res.send({ message: 'Show added to library successfully' });
        });
    });
});


// Get User Library route
app.get('/get-user-library', (req, res) => {
    const token = req.headers['x-access-token'];
    if (!token) {
        return res.status(401).send({ auth: false, message: 'No token provided.' });
    }

    jwt.verify(token, 'secret', (err, decoded) => {
        if (err) {
            return res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
        }

        const userId = decoded.id;

        const sql = `
            SELECT show_id 
            FROM user_library 
            WHERE user_id = ?
        `;

        db.query(sql, [userId], (err, results) => {
            if (err) {
                console.error('Error fetching user library:', err);
                return res.status(500).send(err);
            }

            const showIds = results.map(result => result.show_id);

            Promise.all(showIds.map(showId => {
                return fetch(`https://api.tvmaze.com/shows/${showId}`)
                    .then(response => response.json())
                    .catch(err => console.error('Error fetching show data:', err));
            }))
            .then(shows => {
                res.send(shows);
            })
            .catch(err => {
                console.error('Error fetching show data:', err);
                res.status(500).send(err);
            });
        });
    });
});



// A protected route example
app.get('/me', (req, res) => {
    const token = req.headers['x-access-token'];
    if (!token) {
        return res.status(401).send({ auth: false, message: 'No token provided.' });
    }
    jwt.verify(token, 'secret', (err, decoded) => {
        if (err) {
            return res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
        }
        const sql = 'SELECT * FROM user WHERE id = ?';
        db.query(sql, [decoded.id], (err, results) => {
            if (err) {
                return res.status(500).send(err);
            }
            res.status(200).send(results[0]);
        });
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
