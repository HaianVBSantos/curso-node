function sum (x) {
    return new Promise((resolve, reject) => {
        if(Number(x)== NaN || Number (x)== undefined || typeof x !== 'number'){
        reject('Erro: O valor informado não é um número válido');
        }
            setTimeout(() => {
          resolve( x + 5000);
    }, 3000);

    })
    
    
}

async function main(){
    try {   
        const result = await sum('x')
        console.log('Soma concluída', result);
    } catch (error) {   
        console.log(error)
        console.log(process.env.USERNAME)
    }
    

}   
 

    main();