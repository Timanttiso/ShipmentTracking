import fs from 'node:fs'
import YAML from 'yaml'
import swaggerUi from 'swagger-ui-express'

const spec = YAML.parse(
    fs.readFileSync(new URL('./openapi.yaml', import.meta.url), 'utf8')
)

const swaggerOptions = {
    persistAuthorization: true,

    responseInterceptor: (response) => {
        if (response.url.endsWith('/api/auth/login') && response.status == 200){
            try{
                const { token } = JSON.parse(response.text)
                if (token){
                    window.ui.authActions.authorize({
                        bearerAuth: {
                            name: 'bearerAuth',
                            schema: { type: 'http', scheme: 'bearer' },
                            value: token
                        }
                    })
                }
            }
            catch{

            }
        }
        return response
    }
}

export const docsRouter = [swaggerUi.serve, swaggerUi.setup(spec, { swaggerOptions })]
export { spec }