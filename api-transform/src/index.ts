import Fastify from 'fastify'
import { fetchAllUsers } from './api.js'
import { groupByDepartment } from './transform.js'

const app = Fastify({ logger: true })

app.get('/users/grouped', async () => {
  const users = await fetchAllUsers()
  return groupByDepartment(users)
})

app.listen({ port: 3001, host: '0.0.0.0' }, (err) => {
  if (err) {
    app.log.error(err)
    process.exit(1)
  }
})
