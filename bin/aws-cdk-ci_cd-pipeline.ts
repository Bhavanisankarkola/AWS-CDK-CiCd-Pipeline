#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { AwsCdkCiCdPipelineStack } from '../lib/aws-cdk-ci_cd-pipeline-stack';

const app = new cdk.App();
new AwsCdkCiCdPipelineStack(app, 'AwsCdkCiCdPipelineStack', {

  env: { account: '434625028199', region: 'us-east-1' },

  /* For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html */
});
