//throw new Error('This is a custom error message');

function execute(){

    executeTo()


    };


function executeTo() {
    throw new Error('This is a custom error message');
}

function init(){

    try {
    execute();
    }   catch (error) {
    console.error('An error occurred:', `${error.message}`);

    } 
}
init();


console.log('Starting the application...');