export function parseId(segment){
    const id = Number(segment);
    if (!Number.isInteger(id) || id <= 0) return null;
    return id;
}

export function ensureArgsCount(args, count, msg){
    if (args.length < count) throw new Error(msg || `Faltan argumentos, se requiere ${count}`);
}

export function showJson(obj){
    console.log(JSON.stringify(obj, null, 2));
}