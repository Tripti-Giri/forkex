output "state_bucket" {
  description = "Bucket name to use in every stack's backend block."
  value       = aws_s3_bucket.tfstate.bucket
}

output "github_actions_role_arn" {
  description = "Role ARN for GitHub Actions (aws-actions/configure-aws-credentials)."
  value       = aws_iam_role.github_actions.arn
}
