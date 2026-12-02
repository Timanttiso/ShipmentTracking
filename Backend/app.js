import logger from './utils/logger.js'
import middleware from './utils/middleware.js'
import express from 'express'
import cookieParser from 'cookie-parser'
import shipmentsRouter from './controllers/shipmentsController.js'
import usersRouter from './controllers/usersController.js'
import DestinationRouter from './controllers/destinationController.js'
import shipsRouter from './controllers/shipsController.js'
import healthRouter from './controllers/healthController.js'
import { docsRouter } from './docs/swagger.js'

const app = express()

if(process.env.NODE_ENV != 'test'){
    logger.info('Connecting...')
}
// Postinstall script, whcih can be put back after render demo
//"postinstall": "npm run db:create && npx knex migrate:latest",

app.use(cookieParser())
app.use(express.json())

app.use('/api/shipments', shipmentsRouter)
app.use('/api/destinations', DestinationRouter)
app.use('/api/ships', shipsRouter)
app.use('/api/auth', usersRouter)
app.use('/api/health', healthRouter)

// Access locally here: http://localhost:3001/api/docs
if(process.env.NODE_ENV !== 'production'){
    app.use('/api/docs', ...docsRouter)
}

app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

app.set('trust proxy', 1)

export default app