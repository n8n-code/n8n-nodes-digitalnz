import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DigitalnzApi implements ICredentialType {
        name = 'N8nDevDigitalnzApi';

        displayName = 'Digitalnz API';

        icon: Icon = { light: 'file:../nodes/Digitalnz/digitalnz.svg', dark: 'file:../nodes/Digitalnz/digitalnz.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.digitalnz.org',
                        required: true,
                        placeholder: 'https://api.digitalnz.org',
                        description: 'The base URL of your Digitalnz API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'api_key': '={{$credentials.apiKey}}',
                        },
                },
        };


}
