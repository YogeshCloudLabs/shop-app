# shop-app (application repo)
Three Node.js microservices: user (3001), product (3002), order (3003).

    shop-app/
    ├── services/{user,product,order}/   code, tests, Dockerfile
    ├── docker-compose.yml               local run
    ├── Jenkinsfile                      CI pipeline
    ├── sonar-project.properties         SonarQube settings
    └── docs/architecture.png

Run locally: `docker compose up --build`, then `curl http://localhost:3003/orders`
Deployment config lives in the separate `shop-gitops` repo.
