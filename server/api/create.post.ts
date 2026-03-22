import { defineEventHandler, readBody } from 'h3'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // Generate short ID
  const id = Math.random().toString(36).substring(2, 8) + Math.random().toString(36).substring(2, 6)
  
  const storage = useStorage('data')
  await storage.setItem(id, {
    name: body.name,
    message: body.message,
    photos: body.photos || []
  })
  
  return { id }
})
