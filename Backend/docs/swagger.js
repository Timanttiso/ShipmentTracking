import fs from 'node:fs'
import YAML from 'yaml'
import swaggerUi from 'swagger-ui-express'

const spec = YAML.parse(
    fs.readFileSync(new URL('./openapi.yaml', import.meta.url), 'utf8')
)

export const docsRouter = [swaggerUi.serve, swaggerUi.setup(spec)]
export { spec }