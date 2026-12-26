# First apply uses local state, because the state bucket doesn't exist yet.
# After the first apply succeeds:
#   1. Uncomment the block below and put in your account ID.
#   2. Run: terraform init -migrate-state
# From then on, bootstrap state lives in S3 like every other stack.

# terraform {
#   backend "s3" {
#     bucket       = "forkex-tfstate-<ACCOUNT_ID>"
#     key          = "bootstrap/terraform.tfstate"
#     region       = "ap-south-1"
#     profile      = "forkex"
#     encrypt      = true
#     use_lockfile = true
#   }
# }
