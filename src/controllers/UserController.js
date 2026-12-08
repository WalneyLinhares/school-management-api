import User from '../models/User.js';

class UserController {
    async store(req, res) {
        try {
            const novoUser = await User.create(req.body);
            const { id, nome, email } = novoUser;
            return res.json({ id, nome, email });
        } catch (e) {
            return res.status(400).json({
                errors: e.errors.map(err => err.message),
            });
        }
    }

    // Index
    async index(req, res) {
        try {
            const users = await User.findAll({ attributes: ['id', 'nome', 'email'] });

            res.json(users);
        } catch (e) {
            console.error(e);
            return res.status(500).json(null);
        }
    }
    // Show
    async show(req, res) {
        try {
            const user = await User.findByPk(req.params.id);

            if (!user) return res.status(400).json({
                errors: ['user not found'],
            });

            const { id, nome, email } = user;

            return res.json({ id, nome, email });
        } catch (e) {
            console.error(e);
            return res.status(500).json(null);
        }
    }
    // Update
    async update(req, res) {
        try {

            const user = await User.findByPk(req.userId);

            if (!user) return res.status(400).json({
                errors: ['user not found'],
            });

            const novoDado = await user.update(req.body);

            const { id, nome, email } = novoDado;

            res.json({ id, nome, email });
        } catch (e) {
            console.error(e);
            return res.status(500).json(null);
        }
    }
    // Delete
    async delete(req, res) {
        try {
            const user = await User.findByPk(req.userId);

            if (!user) return res.status(400).json({
                errors: ['user not found'],
            });

            await user.destroy();

            res.json(null);
        } catch (e) {
            console.error(e);
            return res.status(500).json(null);
        }
    }
}

export default new UserController();