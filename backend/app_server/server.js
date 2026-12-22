var express = require('express');
var path = require('path');
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();
var port = process.env.PORT || 3001;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'myapp', 'public')));
app.use('/', indexRouter);
app.use('/users', usersRouter);

app.listen(port, function() {
  console.log('App server listening at http://localhost:' + port);
});
