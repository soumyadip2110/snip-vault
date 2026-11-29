import 'dotenv/config';

import connectDb from './src/config/db.js';
import validateEnv from './src/config/validateEnv.js';
import app from './app.js';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        validateEnv();

        await connectDb();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
