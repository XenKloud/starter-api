// GET / : a health check. Each file in functions/ answers at its own address.
export default () => ({ ok: true, time: new Date().toISOString() });
