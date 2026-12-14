import { GetSecretValueCommand, SecretsManagerClient } from '@aws-sdk/client-secrets-manager';

/** Reads the database password from AWS Secrets Manager at start-up. */
export async function databasePassword(): Promise<string> {
  const client = new SecretsManagerClient({ region: process.env.AWS_REGION ?? 'eu-west-1' });
  const result = await client.send(new GetSecretValueCommand({ SecretId: 'orders/database-password' }));
  return result.SecretString ?? '';
}
