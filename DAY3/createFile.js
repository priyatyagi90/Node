//2 prog
const fs = require('fs');


fs.writeFile('message.txt', 'Node.js File System Working!', (err) => {
  if (err) {
    console.error('Error writing file:', err);
  } else {
    console.log('✅ File created and text written successfully!');
  }
});
