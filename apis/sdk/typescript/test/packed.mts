import { client, v2FactorioConsoleCommandRawPost } from 'factorio-rcon-api-client'

client.setConfig({ baseUrl: 'http://localhost:3000' })
if (typeof v2FactorioConsoleCommandRawPost !== 'function')
  throw new Error('Missing v2FactorioConsoleCommandRawPost in the packed SDK')
