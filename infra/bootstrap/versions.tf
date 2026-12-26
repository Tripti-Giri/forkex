terraform {
  required_version = ">= 1.10"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region  = var.region
  profile = var.aws_profile

  # Safety lock: refuse to touch any account except your personal Forkex account.
  allowed_account_ids = [var.aws_account_id]

  default_tags {
    tags = {
      Project   = "forkex"
      ManagedBy = "terraform"
      Stack     = "bootstrap"
    }
  }
}
