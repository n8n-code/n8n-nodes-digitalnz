import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apiCallsDescription } from './resources/api-calls';

export class Digitalnz implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Digitalnz',
                name: 'N8nDevDigitalnz',
                icon: { light: 'file:./digitalnz.svg', dark: 'file:./digitalnz.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'DigitalNZ Record API OpenAPI specification.',
                defaults: { name: 'Digitalnz' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDigitalnzApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "API Calls",
					"value": "API Calls",
					"description": ""
				}
			],
			"default": ""
		},
		...apiCallsDescription
                ],
        };
}
