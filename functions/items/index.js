// GET /items lists items; POST /items adds one. Keep real data in a database: memory resets when idle.
const items = [{ id: "1", name: "First item" }];

export default async (request) => {
  if (request.method === "POST") {
    const { name } = await request.json();
    if (!name) return Response.json({ error: "Add a name." }, { status: 400 });
    const item = { id: String(items.length + 1), name };
    items.push(item);
    return Response.json(item, { status: 201 });
  }
  return items;
};
