export default defineEventHandler(async (event) => {
  const id = event.context.params?.id
  if (!id) {
    throw createError({ statusCode: 400, message: 'ID is required' })
  }
  
  const storage = useStorage('data')
  const data = await storage.getItem(id)
  
  if (!data) {
    throw createError({ statusCode: 404, message: 'Data not found' })
  }
  
  return data
})
