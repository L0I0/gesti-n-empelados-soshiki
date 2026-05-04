const mongoose = require('mongoose'); 
 
const URI = 'mongodb://Lolo:riolu6803@ac-41izeqt-shard-00-00.cl3qvli.mongodb.net:27017,ac-41izeqt-shard-00-01.cl3qvli.mongodb.net:27017,ac-41izeqt-shard-00-02.cl3qvli.mongodb.net:27017/?ssl=true&replicaSet=atlas-3sj9by-shard-0&authSource=admin&appName=Cluster0'; 

 mongoose.connect(URI)
     .then(db => console.log('DB is connected'))
     .catch(err => console.error(err));  
 module.exports = mongoose; 