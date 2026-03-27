const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

const pasta = './storage';
const arquivo = path.join(pasta, 'aula05.txt');
const conteudo = `Aula 05 - Manipulação de arquivos com Node.js.
Arquivo criado com sucesso durante a atividade final.`;

console.log(chalk.blue('Iniciando criação de pasta e arquivo...'));

if (!fs.existsSync(pasta)) {
    fs.mkdirSync(pasta);
    console.log(chalk.green(`Pasta ${pasta} criada!`));
}

fs.writeFile(arquivo, conteudo, (err) => {
    if (err) {
        console.error(chalk.red('Erro:', err));
        return;
    }
    console.log(chalk.green(`Arquivo ${arquivo} criado!`));

    fs.readFile(arquivo, 'utf8', (err, data) => {
        if (err) {
            console.error(chalk.red('Erro ao ler arquivo:', err));
            return;
        }
        console.log(chalk.yellow('Conteúdo do arquivo:'));
        console.log(chalk.cyan(data));
        console.log(chalk.green('Finalizado com sucesso!'));
    });
});