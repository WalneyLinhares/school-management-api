import Aluno from '../models/Aluno.js';

class HomeController {
    async index(req, res) {
        const novoAluno = await Aluno.create({
            nome: 'Teste2',
            sobrenome: 'Sobrenome',
            email: 'teste@email.com',
            idade: 25,
            peso: 70.5,
            altura: 1.75
        });
        res.json(novoAluno);
    }
}

export default new HomeController();