import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async (req, res, next) => {
    const { authorization } = req.headers;

    if (!authorization) return res.status(401).json({
       errors: ['Authorization required'],
    });

    const [, token] = authorization.split(' ');

    try {
        const dados = jwt.verify(token, process.env.TOKEN_SECRET);
        const { id, email } = dados;

        const user = await User.findOne({
            where: { id, email },
        });

        if (!user) return res.status(401).json({
            errors: ['User invalid'],
        });

        req.userId = id;
        req.userEmail = email;

        return next();
    } catch (e) {
        console.error(e);
        return res.status(401).json({
            errors: ['Token invalid or expired'],
        });
    }
};