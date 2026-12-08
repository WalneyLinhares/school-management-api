import User from '../models/User.js';

class UserController {
    async store(req, res) {
        try {
            const novoUser = await User.create(req.body);
            return res.json(novoUser);
        } catch (e) {
            return res.status(400).json({
                errors: e.errors.map(err => err.message),
            });
        }
    }

    // Index
    async index(req, res) {
        try {
            const users = await User.findAll();
            res.json(users);
        } catch (e) {
            console.error(e);
            return res.json(null);
        }
    }
    // Show
    async show(req, res) {
        try {
            const { id } = req.params;
            const user = await User.findByPk(id);
            res.json(user);
        } catch (e) {
            console.error(e);
            return res.json(null);
        }
    }
    // Update
    async update(req, res) {
        try {
            const { id } = req.params;

            if (!id) return res.status(400).json({
                errors: ['Id is required'],
            });

            const user = await User.findByPk(id);

            if (!user) return res.status(400).json({
                errors: ['user not found'],
            });

            const novoDado = await user.update(req.body);

            res.json(novoDado);
        } catch (e) {
            console.error(e);
            return res.json(null);
        }
    }
    // Delete
    async delete(req, res) {
        try {
            const { id } = req.params;

            if (!id) return res.status(400).json({
                errors: ['Id is required'],
            });

            const user = await User.findByPk(id);

            if (!user) return res.status(400).json({
                errors: ['user not found'],
            });

            await user.destroy();

            res.json(user);
        } catch (e) {
            console.error(e);
            return res.json(null);
        }
    }
}

export default new UserController();