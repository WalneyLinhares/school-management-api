const bcryptjs = require('bcryptjs');

module.exports = {
    async up (queryInterface) {
        await queryInterface.bulkInsert('users',
[
            {
                nome: 'John Doe',
                email: 'John1@gmail.com',
                password_hash: bcryptjs.hashSync('123456', 8),
                created_at: new Date(),
                updated_at: new Date()
            },
            {
                nome: 'John Doe2',
                email: 'John2@gmail.com',
                password_hash: bcryptjs.hashSync('123456', 8),
                created_at: new Date(),
                updated_at: new Date()
            },
        ],
    {});
    },

    async down () {
    }
};
