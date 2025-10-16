import {dispatch} from './commands.js';

const rawArgs = process.argv.slice(2);
if (rawArgs.length === 0){
    console.log('Use: npm start <METHOD> <resource>/<id?> [args]');
    console.log('Ex: npm start GET products');
    process.exit(0);
}

(async () => {
    try {
        await dispatch(rawArgs);
    } catch (error) {
        console.error('Error:', error.message || error);
        process.exit(1);
    }
})();