const BASE = 'https://fakestoreapi.com/products';

export async function getAll(){
    const res = await fetch(BASE);
    if (!res.ok) throw new Error(`Error ${res.status} al obtener Productos.`);
    return res.json();
}

export async function getById(id){
    const res = await fetch(`${BASE}/${id}`);
    if (!res.ok) throw new Error(`Producto ${id} no encontrado, (status ${res.status})`);
    return res.json();
}

export async function createP({title, price, category}){
    const res = await fetch(BASE,{
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({title, price, category})
    });
    if (!res.ok) throw new Error(`Error al crear (status ${res.status})`);
    return res.json();
}

export async function deleteP(id){
    const res = await fetch(`${BASE}/${id}`, {method: 'DELETE'});
    if (!res.ok) throw new Error(`Error al eliminar ${id} (status ${res.status})`);
    return res.json();
}