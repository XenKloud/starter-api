// GET /items/1 : context.params.id comes from the file name.
export default (request, context) => ({ id: context.params.id });
