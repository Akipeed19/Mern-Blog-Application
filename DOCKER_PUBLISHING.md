# Docker image publishing

The `Publish Docker images` GitHub Actions workflow publishes both application images to GitHub Container Registry and Docker Hub:

- `ryzen2024/mern_stack_backend`
- `ryzen2024/mern_stack_frontend`

It publishes `main`, `latest`, and commit SHA tags for pushes to `main`, plus version tags for `v*.*.*` releases.

## Docker Hub credentials

Before the workflow can publish to Docker Hub, add these repository secrets in **GitHub → Settings → Secrets and variables → Actions**:

- `DOCKERHUB_USERNAME`: `ryzen2024`
- `DOCKERHUB_TOKEN`: a Docker Hub personal access token with write access to these repositories

Create the token in Docker Hub under **Account settings → Personal access tokens**. Do not commit or share the token. After adding both secrets, rerun any failed `Publish Docker images` workflow from the GitHub Actions tab.
