var express = require('express');
var router = express.Router();
var mysql = require('mysql');

var con = mysql.createConnection({
    host: "localhost",
    user: "swetha",
    password: "Swetha@123",
    database: "Test"
  });
  
  con.connect(function(err) {
    if (err) throw err;
    console.log("Connected!");
  });
  
/* GET users listing. */
router.get('/:id', function(req, res, next) {
    con.query("SELECT * FROM Persons WHERE PersonID=" + req.params.id, function (err, result, fields) {
      if (err) throw err;
      console.log(result);
      res.json(result);
    });   
  // res.send('your ID is ' +req.params.id);
});

router.get('/', function(req, res, next) {
  con.query("SELECT * FROM Persons" , function (err, result, fields) {
    if (err) throw err;
    console.log(result);
    res.json(result);
  });   
// res.send('your ID is ' +req.params.id);
});

router.post('/', function(req, res, next) {
  const person_id=req.body.person_id;
  const last_name=req.body.last_name;
  const first_name=req.body.first_name;
  // con.query("INSERT INTO Persons (PersonID, LastName, FirstName) VALUES ("+person_id+", '"+last_name+"', '"+first_name+"')", function (err, result, fields) {
  //   if (err) throw err;
  //   console.log("1 record inserted");
  //   res.send('1 record inserted');
  //});
  var s="Welcome " + " "+last_name + " " +first_name +"<br/>"+ "your user id "+person_id; 
res.send(s);
});


module.exports = router;