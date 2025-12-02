# Product API Solution - AWS Pricing Analysis

**Analysis Date:** December 2, 2025  
**Region:** US East (N. Virginia)  
**Pricing Model:** ON DEMAND  

## Executive Summary

This analysis provides detailed cost estimates for the Product API solution, a serverless architecture using AWS Lambda, API Gateway, and DynamoDB. The solution is designed for scalable product data management with flexible JSON storage capabilities.

## Architecture Overview

The Product API system consists of:
- **API Gateway (REST API)**: Entry point for API requests
- **AWS Lambda**: Serverless compute for API logic (Node.js 18.x runtime)
- **DynamoDB**: NoSQL database with on-demand billing
- **CDK**: Infrastructure as Code deployment

## Service Pricing Breakdown

### 1. AWS Lambda

**Compute Pricing (x86 Architecture):**
- **Requests**: $0.0000002 per request
- **Duration (GB-Second)**:
  - Tier 1 (0-6B GB-seconds): $0.0000166667 per GB-second
  - Tier 2 (6B-15B GB-seconds): $0.0000150000 per GB-second
  - Tier 3 (15B+ GB-seconds): $0.0000133334 per GB-second

**Configuration Assumptions:**
- Memory: 128 MB (0.125 GB)
- Average execution time: 200ms per request
- Runtime: Node.js 18.x

### 2. Amazon API Gateway

**REST API Pricing:**
- **First 333 million requests/month**: $3.50 per million requests
- **Next 667 million requests/month**: $2.80 per million requests
- **Next 19 billion requests/month**: $2.38 per million requests
- **Over 20 billion requests/month**: $1.51 per million requests

### 3. Amazon DynamoDB

**On-Demand Pricing:**
- **Read Request Units**: $0.125 per million read request units
- **Write Request Units**: $0.625 per million write request units
- **Storage**: 
  - First 25 GB: Free
  - Beyond 25 GB: $0.25 per GB-month

**Free Tier Benefits:**
- 25 GB storage per month (first 12 months)
- 2.5 million DynamoDB Streams read requests per month

## Cost Scenarios

### Scenario 1: Low Usage (Development/Testing)
**Monthly Usage:**
- API Requests: 10,000
- Lambda Invocations: 10,000
- DynamoDB Operations: 5,000 reads, 2,000 writes
- Storage: 1 GB

**Monthly Costs:**
- **API Gateway**: 10,000 × $0.0000035 = $0.035
- **Lambda**: 
  - Requests: 10,000 × $0.0000002 = $0.002
  - Compute: 10,000 × 0.2s × 0.125GB × $0.0000166667 = $0.004
- **DynamoDB**:
  - Reads: 5,000 × $0.000000125 = $0.0006
  - Writes: 2,000 × $0.000000625 = $0.00125
  - Storage: Free (under 25 GB)

**Total Monthly Cost: $0.043**

### Scenario 2: Medium Usage (Production - Moderate Load)
**Monthly Usage:**
- API Requests: 1,000,000
- Lambda Invocations: 1,000,000
- DynamoDB Operations: 500,000 reads, 200,000 writes
- Storage: 10 GB

**Monthly Costs:**
- **API Gateway**: 1,000,000 × $0.0000035 = $3.50
- **Lambda**: 
  - Requests: 1,000,000 × $0.0000002 = $0.20
  - Compute: 1,000,000 × 0.2s × 0.125GB × $0.0000166667 = $0.42
- **DynamoDB**:
  - Reads: 500,000 × $0.000000125 = $0.063
  - Writes: 200,000 × $0.000000625 = $0.125
  - Storage: Free (under 25 GB)

**Total Monthly Cost: $4.31**

### Scenario 3: High Usage (Production - Heavy Load)
**Monthly Usage:**
- API Requests: 10,000,000
- Lambda Invocations: 10,000,000
- DynamoDB Operations: 5,000,000 reads, 2,000,000 writes
- Storage: 100 GB

**Monthly Costs:**
- **API Gateway**: 10,000,000 × $0.0000035 = $35.00
- **Lambda**: 
  - Requests: 10,000,000 × $0.0000002 = $2.00
  - Compute: 10,000,000 × 0.2s × 0.125GB × $0.0000166667 = $4.17
- **DynamoDB**:
  - Reads: 5,000,000 × $0.000000125 = $0.625
  - Writes: 2,000,000 × $0.000000625 = $1.25
  - Storage: (100-25) × $0.25 = $18.75

**Total Monthly Cost: $61.79**

## Cost Optimization Recommendations

### Immediate Optimizations
1. **Lambda Memory Optimization**: Monitor actual memory usage and adjust from 128MB if needed
2. **DynamoDB Query Optimization**: Use efficient query patterns to minimize RCU/WCU consumption
3. **API Gateway Caching**: Consider enabling caching for frequently accessed endpoints
4. **Lambda Cold Start Optimization**: Implement connection pooling and optimize initialization code

### Long-term Considerations
1. **Reserved Capacity**: For predictable workloads, consider DynamoDB reserved capacity
2. **Provisioned Concurrency**: For consistent performance requirements, evaluate Lambda provisioned concurrency
3. **Multi-Region Strategy**: Assess data transfer costs if expanding to multiple regions
4. **Monitoring and Alerting**: Implement CloudWatch alarms for cost anomaly detection

## Free Tier Benefits (First 12 Months)

- **Lambda**: 1M requests and 400,000 GB-seconds per month
- **DynamoDB**: 25 GB storage, 25 RCU, 25 WCU
- **API Gateway**: No free tier for REST API

## Assumptions and Exclusions

### Assumptions
- Standard ON DEMAND pricing model
- US East (N. Virginia) region
- No caching or optimization applied initially
- Average Lambda execution time of 200ms
- Typical product document size of 2KB
- No cross-region data transfer

### Exclusions
- Data transfer costs between regions
- CloudWatch logs and monitoring costs
- Development and maintenance costs
- SSL certificate costs (if custom domain used)
- Backup and disaster recovery costs
- Third-party integrations or services

## Annual Cost Projections

| Scenario | Monthly Cost | Annual Cost |
|----------|-------------|-------------|
| Low Usage | $0.043 | $0.52 |
| Medium Usage | $4.31 | $51.72 |
| High Usage | $61.79 | $741.48 |

## Conclusion

The Product API solution offers excellent cost efficiency for serverless workloads, with costs scaling directly with usage. The pay-per-use model makes it ideal for variable workloads and provides significant cost savings compared to traditional server-based architectures.

For production deployments, we recommend starting with the medium usage scenario and implementing monitoring to track actual usage patterns and optimize costs accordingly.

---

**Note**: All prices are current as of December 2, 2025, and subject to change. For the most up-to-date pricing, please refer to the AWS Pricing Calculator at https://calculator.aws.
