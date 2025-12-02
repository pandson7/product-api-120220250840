import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class ProductApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const suffix = '120220250840';

    // DynamoDB Table
    const productTable = new dynamodb.Table(this, `ProductTable${suffix}`, {
      tableName: `ProductSpecifications${suffix}`,
      partitionKey: {
        name: 'product_id',
        type: dynamodb.AttributeType.STRING
      },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    // Enable auto scaling
    productTable.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });

    productTable.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });

    // Lambda Function
    const productApiFunction = new lambda.Function(this, `ProductApiFunction${suffix}`, {
      functionName: `ProductApiFunction${suffix}`,
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const tableName = process.env.TABLE_NAME;

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With'
  };

  try {
    const { httpMethod, pathParameters } = event;
    
    if (httpMethod === 'OPTIONS') {
      return {
        statusCode: 200,
        headers,
        body: ''
      };
    }

    if (httpMethod === 'GET') {
      if (pathParameters && pathParameters.id) {
        // Get single product
        const result = await docClient.send(new GetCommand({
          TableName: tableName,
          Key: { product_id: pathParameters.id }
        }));
        
        if (!result.Item) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ success: false, message: 'Product not found' })
          };
        }
        
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ success: true, data: result.Item })
        };
      } else {
        // Get all products
        const result = await docClient.send(new ScanCommand({
          TableName: tableName
        }));
        
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ 
            success: true, 
            data: result.Items || [], 
            count: result.Items ? result.Items.length : 0 
          })
        };
      }
    }
    
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ success: false, message: 'Method not allowed' })
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ success: false, message: 'Internal server error' })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: productTable.tableName
      },
      timeout: cdk.Duration.seconds(30),
      memorySize: 128
    });

    // Grant DynamoDB permissions to Lambda
    productTable.grantReadData(productApiFunction);

    // API Gateway
    const api = new apigateway.RestApi(this, `ProductApi${suffix}`, {
      restApiName: `ProductApi${suffix}`,
      description: 'Product API for accessing product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
      }
    });

    // Lambda integration
    const lambdaIntegration = new apigateway.LambdaIntegration(productApiFunction, {
      requestTemplates: { 'application/json': '{ "statusCode": "200" }' }
    });

    // API routes
    const products = api.root.addResource('products');
    products.addMethod('GET', lambdaIntegration);

    const productById = products.addResource('{id}');
    productById.addMethod('GET', lambdaIntegration);

    // Output API Gateway URL
    new cdk.CfnOutput(this, 'ApiGatewayUrl', {
      value: api.url,
      description: 'API Gateway URL'
    });

    new cdk.CfnOutput(this, 'DynamoDBTableName', {
      value: productTable.tableName,
      description: 'DynamoDB Table Name'
    });
  }
}
