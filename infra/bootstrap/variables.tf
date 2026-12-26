variable "aws_account_id" {
  description = "Your personal AWS account ID (12 digits). Terraform refuses to run against any other account."
  type        = string

  validation {
    condition     = can(regex("^[0-9]{12}$", var.aws_account_id))
    error_message = "aws_account_id must be exactly 12 digits."
  }
}

variable "aws_profile" {
  description = "AWS CLI profile for the personal account (created with `aws login --profile forkex`)."
  type        = string
  default     = "forkex"
}

variable "region" {
  description = "Home region."
  type        = string
  default     = "ap-south-1"
}

variable "github_repo" {
  description = "GitHub repo allowed to deploy, as owner/name (for example yourname/forkex)."
  type        = string

  validation {
    condition     = can(regex("^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$", var.github_repo))
    error_message = "github_repo must look like owner/name."
  }
}
