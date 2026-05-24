import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import { CodePipeline, CodePipelineSource, ShellStep} from 'aws-cdk-lib/pipelines';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class AwsCdkCiCdPipelineStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    //AWS CodePipeline  
    const demopipeline = new CodePipeline(this, 'DemoPipeline', {
      synth : new ShellStep('Synth', {
        input : CodePipelineSource.gitHub('Bhavanisankarkola/DE-Automation-Using-AWS-Services', 'main'),
        commands : [
          'npm ci',
          'npm run build',
          'npx cdk synth'
        ]
      })
    });
  }
}
