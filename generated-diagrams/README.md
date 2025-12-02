# Product API - AWS Architecture Diagrams

This directory contains AWS architecture diagrams for the Product API project, generated based on the technical design document.

## Generated Diagrams

### 1. Basic Architecture Overview
**File:** `product-api-architecture.png`
**Description:** High-level serverless architecture showing the main components and data flow from client to database.

**Components:**
- Client Application (User interface)
- API Gateway (REST API endpoint)
- Lambda Function (Node.js 18.x runtime)
- DynamoDB (ProductSpecifications table)

### 2. Detailed Architecture with Endpoints
**File:** `product-api-detailed.png`
**Description:** Detailed view showing specific API endpoints and component specifications.

**Features:**
- API Gateway with specific endpoints (GET /products, GET /products/{id})
- Lambda function with runtime specifications
- DynamoDB table with configuration details
- Organized in logical clusters

### 3. Infrastructure & Deployment View
**File:** `product-api-infrastructure.png`
**Description:** Infrastructure-focused diagram showing deployment tools and AWS service relationships.

**Components:**
- AWS CDK for Infrastructure as Code
- IAM roles and permissions
- Sample data integration
- Complete service relationships

## Architecture Highlights

- **Serverless Design:** Fully serverless architecture using AWS Lambda and DynamoDB
- **RESTful API:** Clean REST API design with proper HTTP methods
- **Scalable Storage:** DynamoDB with on-demand billing for flexible scaling
- **Infrastructure as Code:** AWS CDK for reproducible deployments
- **Security:** IAM roles with least privilege access

## API Endpoints

- `GET /products` - Retrieve all products
- `GET /products/{id}` - Retrieve specific product by ID

## Technical Specifications

- **Runtime:** Node.js 18.x
- **Memory:** 128 MB
- **Timeout:** 30 seconds
- **Database:** DynamoDB with product_id as partition key
- **Billing:** On-demand pricing model

## Generated On
Date: December 2, 2024
Project: product-api-120220250840
