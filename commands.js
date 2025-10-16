import {
    getAll,
    getById,
    createP,
    deleteP
}   from './api.js';
import { parseId, ensureArgsCount, showJson} from './utils.js';

export async function dispatch(rawArgs){
    const [methodRaw, resourceRaw, ...rest] = rawArgs;
    const method = (methodRaw || '').toUpperCase();

    if (!resourceRaw) throw new Error('Recurso no especificado.');

    const [resource, maybeId] = resourceRaw.split('/');

    if (resource !== 'products') throw new Error("Recurso no soportado, solo existen 'products'.");

    if (method === 'GET'){
        if(maybeId) {
            const id = parseId(maybeId);
            if (!id) throw new Error('ProductId Invalido');
            const product = await getById(id);
            showJson(product);
            return;
        }
        const list = await getAll();
        showJson(list);
        return;
    }

    if (method === 'POST'){
        ensureArgsCount(rest, 3, 'POST products <title> <price> <category>');
        const [titleRaw, priceRaw, category] = rest;
        const price = Number(priceRaw);
        if (Number.isNaN(price)) throw new Error('Price debe ser numerico.');
        const product = await createP({title: titleRaw, price, category});
        showJson(product);
        return;
    }

    if (method === 'DELETE'){
        if (!maybeId) throw new Error('DELETE products/<id>');
        const id = parseId(maybeId);
        if(!id) throw new Error('ProductId invalido para DELETE.');
        const res = await deleteP(id);
        showJson(res);
        return;
    }

    throw new Error(`Metodo no soportado: ${method}`);
}
