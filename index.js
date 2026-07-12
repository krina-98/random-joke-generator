import https from 'https';
import chalk from 'chalk';

// https://official-joke-api.appspot.com/random_joke

const getjoke = () => {
    const url = "https://official-joke-api.appspot.com/random_joke";

    https.get(url, (response)=> {
        let data = ""
        response.on('data', (chunk) => {
            data += chunk;
        })

        response.on('end', () => {
            const joke = JSON.parse(data);
            console.log(chalk.red(`${joke.setup}`))
            console.log(chalk.redBright(`${joke.punchline}`))
        })

        response.on('error', (error) => {
            console.log(error)
        })
    })
}

getjoke();