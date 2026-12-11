import Aluno from "../models/Aluno.js";
import Foto from "../models/Foto.js";

class AlunoController {
    async index(req, res) {
        const alunos = await Aluno.findAll({
            attributes: ['id', 'nome', 'sobrenome', 'email', 'idade', 'peso', 'altura'],
            order: [['id', 'DESC'], [Foto, 'id', 'DESC']],
            include: {
                model: Foto,
                attributes: ['url', 'filename']
            },
        });
        res.json(alunos);
    }

    async store(req, res) {
        try {
            const aluno = await Aluno.create(req.body);

            return res.json(aluno);
        } catch (e) {
            console.error(e);
            return res.status(404).send({
                errors: e.errors.map((err) => err.message)
            });
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;

            if (!id) return res.status(404).send({
                errors: ['id is required']
            });

            const aluno = await Aluno.findByPk(id);

            if (!aluno) return res.status(404).send({
                errors: ['aluno not found']
            });

            const alunoAtualizado = await aluno.update(req.body);

            return res.json(alunoAtualizado);
        } catch (e) {
            console.error(e);
            return res.status(404).send({
                errors: e.errors.map((err) => err.message)
            });
        }
    }

    async show(req, res) {
        try {
            const { id } = req.params;

            if (!id) return res.status(404).send({
                errors: ['id is required']
            });

            const aluno = await Aluno.findByPk(id, {
                attributes: ['id', 'nome', 'sobrenome', 'email', 'idade', 'peso', 'altura'],
                order: [['id', 'DESC'], [Foto, 'id', 'DESC']],
                include: {
                    model: Foto,
                    attributes: ['url', 'filename']
                },
            });

            if (!aluno) return res.status(404).send({
                errors: ['aluno not found']
            });

            return res.json(aluno);
        } catch (e) {
            console.error(e);
            return res.status(404).send({
                errors: e.errors.map((err) => err.message)
            });
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params;

            if (!id) return res.status(404).send({
                errors: ['id is required']
            });

            const aluno = await Aluno.findByPk(id);

            if (!aluno) return res.status(404).send({
                errors: ['aluno not found']
            });

            await aluno.destroy();

            return res.json('Deleted');
        } catch (e) {
            console.error(e);
            return res.status(404).send({
                errors: e.errors.map((err) => err.message)
            });
        }
    }
}

export default new AlunoController();