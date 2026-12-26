# Bootstrap state lives in S3, in the bucket this stack created.
# The bucket name (it contains the account ID) is kept out of git, in backend.hcl:
#   terraform init -backend-config=backend.hcl

terraform {
  backend "s3" {
    key          = "bootstrap/terraform.tfstate"
    region       = "ap-south-1"
    profile      = "forkex"
    encrypt      = true
    use_lockfile = true
  }
}