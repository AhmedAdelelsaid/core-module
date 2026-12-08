var http = require('http');
var fs = require('fs');
var path = require('path');
var fileusers =path.resolve('users.json');
var server = http.createServer((req, res)=> {

    if (req.method == 'POST' && req.url == '/user') {

        var body = '';

        req.on('data', (chunk)=> {

            body = body + chunk;

        });

        req.on('end', ()=> {

            var newUser = JSON.parse(body);

            var users = JSON.parse(fs.readFileSync(fileusers, 'utf8'));

            if (users[newUser.email] != undefined) {

                res.end(JSON.stringify({
                    message: 'Email already exists.'
                }));

            } else {

                users[newUser.email] = newUser;

                fs.writeFileSync(fileusers, JSON.stringify(users));

                res.end(JSON.stringify({
                    message: 'User added successfully.'
                }));

            }

        });

    }

});

server.listen(3000, ()=> {

    console.log('Server is running on port 3000');

});

