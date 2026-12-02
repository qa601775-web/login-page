var student = ['usaid', 'fuzail', 'farhan', 'abdul', 'arman'];

var std = prompt('Enter your name');

var found = true;

for (let i = 0; i < student.length; i++) {

    if (std === student[i]) {
        found = false;
        break;
    }
}

if (found === false) {
    alert('You are welcome');
    console.log('access granted');
    
} else {
    alert('you are not allowed')
console.log('access denied');

}







