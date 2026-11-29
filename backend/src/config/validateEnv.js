const requiredEnvVariables = [
    'MONGO_URI',
    'CORS_ORIGIN',
    'ACCESS_TOKEN_SECRET',
    'ACCESS_TOKEN_EXPIRY',
    'REFRESH_TOKEN_SECRET',
    'REFRESH_TOKEN_EXPIRY'
];

const validateEnv = () => {
    const missingVariables = requiredEnvVariables.filter(
        (variable) => !process.env[variable]?.trim()
    );

    if (missingVariables.length > 0) {
        throw new Error(
            `Missing required environment variables: ${missingVariables.join(', ')}`
        );
    }
};

export default validateEnv;
