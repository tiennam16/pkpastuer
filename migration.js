const mongoose = require('mongoose');
const Chuyen = require('./src/app/models/Chuyenkhoa');

async function run() {
  await mongoose.connect('mongodb://localhost:27017/education_dev');
  // use raw collection rename to be sure
  const raw = mongoose.connection.db.collection('chuyenkhoas');
  const result = await raw.updateMany({ desciption1: { $exists: true } }, { $rename: { 'desciption1': 'description1' } });
  console.log('raw update result', result.result);
  
  // verify count
  const docs = await Chuyen.find({ description1: { $exists: true } });
  console.log('docs with description1', docs.length);

  process.exit();
}
run().catch(err=>{console.error(err);process.exit(1);});
